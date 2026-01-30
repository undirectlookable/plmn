import fs from "fs/promises";
import path from "path";

const DATA_URL = "https://mcc-mnc.net/mcc-mnc.csv";
const DATA_DIR = "./dist/data";

type Operator = {
  mcc: string;
  mnc: string;
  plmn: string;
  region: string | null;
  country: string | null;
  iso: string | null;
  operator: string;
  brand: string | null;
  tadig: string | null;
  bands: string[];
};

function parseBands(bandsStr: string): string[] {
  if (!bandsStr || bandsStr.trim() === "") {
    return [];
  }
  return bandsStr.split("/").map((b) => b.trim());
}

function parseField(field: string): string | null {
  const trimmed = field.trim();
  return trimmed === "" ? null : trimmed;
}

async function ensureDataDir(): Promise<void> {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

async function clearDataDir(): Promise<void> {
  const files = await fs.readdir(DATA_DIR);
  for (const file of files) {
    if (file.endsWith(".json")) {
      await fs.unlink(path.join(DATA_DIR, file));
    }
  }
}

async function downloadAndParse(): Promise<void> {
  await ensureDataDir();

  console.log(`Downloading data from ${DATA_URL}...`);
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Failed to download data: ${response.statusText}`);
  }

  // Clear old data files before writing new ones
  console.log("Clearing old data files...");
  await clearDataDir();

  const text = await response.text();
  const lines = text.split("\n");

  // Skip BOM and header line
  const dataLines = lines.slice(1).filter((line) => line.trim() !== "");

  console.log(`Processing ${dataLines.length} records...`);

  let processed = 0;
  for (const line of dataLines) {
    // Split by semicolon
    const fields = line.split(";").map((f) => f.trim());

    if (fields.length < 9) {
      continue;
    }

    const [
      mcc,
      mnc,
      plmn,
      regionRaw,
      countryRaw,
      isoRaw,
      operator,
      brandRaw,
      tadigRaw,
      ...rest
    ] = fields;

    const bandsStr = rest.join(";"); // Rejoin in case bands contain semicolons

    const record: Operator = {
      mcc,
      mnc,
      plmn,
      region: parseField(regionRaw),
      country: parseField(countryRaw),
      iso: parseField(isoRaw),
      operator,
      brand: parseField(brandRaw),
      tadig: parseField(tadigRaw),
      bands: parseBands(bandsStr),
    };

    // Write to individual JSON file
    const filePath = path.join(DATA_DIR, `${plmn}.json`);
    await fs.writeFile(filePath, JSON.stringify(record, null, 2), "utf-8");

    processed++;
  }

  console.log(`Done! Processed ${processed} records.`);
  console.log(`JSON files written to ${DATA_DIR}/`);
}

await downloadAndParse().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
