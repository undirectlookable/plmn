/**
 * PLMN - Mobile Network Operator Lookup Library
 *
 * @remarks
 * This library provides programmatic access to mobile network operator
 * information by MCC/MNC (PLMN) codes. Data is sourced from mcc-mnc.net.
 *
 * @packageDocumentation
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import type { Operator, OperatorInput } from "./types.js";

// Re-export types
export type { Operator, OperatorInput } from "./types.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Retrieves operator information for a given MCC/MNC combination.
 *
 * @remarks
 * This function looks up operator information by reading the corresponding
 * JSON file from the data directory. The PLMN code is formed by concatenating
 * the MCC and MNC values.
 *
 * If the PLMN code is not found in the database, the function returns `null`.
 *
 * @param input - Object containing MCC (Mobile Country Code) and MNC (Mobile Network Code)
 * @returns Operator object if found, `null` if the PLMN code does not exist in the database
 *
 * @example
 * ```ts
 * import { getOperatorInfo } from 'plmn';
 *
 * const operator = getOperatorInfo({ mcc: '310', mnc: '260' });
 * console.log(operator);
 * // {
 * //   mcc: '310',
 * //   mnc: '260',
 * //   plmn: '310260',
 * //   region: 'North America and the Caribbean',
 * //   country: 'United States of America',
 * //   iso: 'US',
 * //   operator: 'T-Mobile USA',
 * //   brand: 'T-Mobile',
 * //   tadig: 'USAW6',
 * //   bands: ['GSM 1900', 'LTE 700', '5G 600']
 * // }
 * ```
 *
 * @example
 * Not found case:
 * ```ts
 * import { getOperatorInfo } from 'plmn';
 *
 * const operator = getOperatorInfo({ mcc: '000', mnc: '000' });
 * console.log(operator); // null
 * ```
 */
export function getOperatorInfo(input: OperatorInput): Operator | null {
  const { mcc, mnc } = input;
  const plmn = mcc + mnc;

  try {
    const dataPath = join(__dirname, "data", `${plmn}.json`);
    const data = readFileSync(dataPath, "utf-8");
    return JSON.parse(data) as Operator;
  } catch {
    // File not found or invalid JSON - return null
    return null;
  }
}
