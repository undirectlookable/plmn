/**
 * Represents a mobile network operator's information.
 *
 * @remarks
 * This type contains comprehensive data about a mobile network operator
 * identified by its PLMN (Public Land Mobile Network) code, which is the
 * combination of MCC (Mobile Country Code) and MNC (Mobile Network Code).
 *
 * @property mcc - Mobile Country Code (3 digits) - identifies the country
 * @property mnc - Mobile Network Code (2-3 digits) - identifies the operator within the country
 * @property plmn - Combined PLMN code (MCC + MNC), e.g., "310260"
 * @property region - Geographic region (e.g., "North America and the Caribbean") or null if not available
 * @property country - Full country name or null if not available
 * @property iso - ISO 3166-1 alpha-2 country code (e.g., "US", "GB") or null if not available
 * @property operator - Full legal operator name (always present)
 * @property brand - Commercial brand name if different from operator, or null
 * @property tadig - TADIG code for international roaming (if available) or null
 * @property bands - Array of supported frequency bands (e.g., ["LTE 700", "5G 600"])
 *
 * @example
 * ```ts
 * {
 *   mcc: '310',
 *   mnc: '260',
 *   plmn: '310260',
 *   region: 'North America and the Caribbean',
 *   country: 'United States of America',
 *   iso: 'US',
 *   operator: 'T-Mobile USA',
 *   brand: 'T-Mobile',
 *   tadig: 'USAW6',
 *   bands: ['GSM 1900', 'LTE 700', '5G 600']
 * }
 * ```
 */
export type Operator = {
  /** Mobile Country Code (3 digits) */
  mcc: string;
  /** Mobile Network Code (2-3 digits) */
  mnc: string;
  /** Combined PLMN code (MCC + MNC) */
  plmn: string;
  /** Geographic region or null if not available */
  region: string | null;
  /** Full country name or null if not available */
  country: string | null;
  /** ISO 3166-1 alpha-2 country code or null if not available */
  iso: string | null;
  /** Full legal operator name */
  operator: string;
  /** Commercial brand name if different from operator, or null */
  brand: string | null;
  /** TADIG code for international roaming, or null if not available */
  tadig: string | null;
  /** Array of supported frequency bands */
  bands: string[];
};

/**
 * Input type for looking up operator information.
 *
 * @remarks
 * Pass an object with `mcc` and `mnc` properties to {@link getOperatorInfo}
 * to retrieve operator information.
 *
 * @property mcc - Mobile Country Code (3 digits, e.g., "310")
 * @property mnc - Mobile Network Code (2-3 digits, e.g., "260")
 *
 * @example
 * ```ts
 * import { getOperatorInfo } from 'plmn';
 *
 * const operator = getOperatorInfo({ mcc: '310', mnc: '260' });
 * ```
 */
export type OperatorInput = {
  /** Mobile Country Code (3 digits) */
  mcc: string;
  /** Mobile Network Code (2-3 digits) */
  mnc: string;
};
