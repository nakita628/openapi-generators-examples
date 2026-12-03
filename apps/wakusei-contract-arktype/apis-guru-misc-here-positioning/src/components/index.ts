import { type } from 'arktype'

export const ApiHealthStatusSchema = type({
  'status?': type('string').describe('Health status of API'),
})

export type ApiHealthStatusSchema = typeof ApiHealthStatusSchema.infer

export const ApiVersionSchema = type({
  'apiVersion?': type('string').describe('Version of API'),
  'serviceVersion?': type('string').describe('Version of the Service'),
})

export type ApiVersionSchema = typeof ApiVersionSchema.infer

export const AuthErrorSchema = type({
  'error?': type('string').describe('Error message'),
  'error_description?': type('string').describe('Detailed information about the error'),
}).describe('Error object reported in case of authentication or authorization errors.')

export type AuthErrorSchema = typeof AuthErrorSchema.infer

export const BaseLatSchema = type('number >= -90 & number <= 90').describe('Base station latitude')

export type BaseLatSchema = typeof BaseLatSchema.infer

export const BaseLngSchema = type('number >= -180 & number <= 180').describe(
  'Base station longitude',
)

export type BaseLngSchema = typeof BaseLngSchema.infer

export const BcchSchema = type('number.integer >= 0 & number.integer <= 1023').describe(
  'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
)

export type BcchSchema = typeof BcchSchema.infer

export const BsicSchema = type('number.integer >= 0 & number.integer <= 63').describe(
  'Base Station Identity Code (BSIC, for instance, color code)',
)

export type BsicSchema = typeof BsicSchema.infer

export const BsidSchema = type('number.integer >= 0 & number.integer <= 65535').describe(
  'Base Station ID (CDMA BSID, BID)',
)

export type BsidSchema = typeof BsidSchema.infer

export const ChannelSchema = type('number.integer >= 0 & number.integer <= 2047').describe(
  'CDMA channel frequency',
)

export type ChannelSchema = typeof ChannelSchema.infer

export const PnOffsetSchema = type('number.integer >= 0 & number.integer <= 511').describe(
  'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
)

export type PnOffsetSchema = typeof PnOffsetSchema.infer

export const CdmaLocalIdSchema = type({
  channel: ChannelSchema,
  pnOffset: PnOffsetSchema,
  '+': 'reject',
}).describe('Local identification parameters of CDMA serving cell')

export type CdmaLocalIdSchema = typeof CdmaLocalIdSchema.infer

export const NidSchema = type('number.integer >= 0 & number.integer <= 65535').describe(
  'Network ID (NID)',
)

export type NidSchema = typeof NidSchema.infer

export const PilotPowerSchema = type('number.integer >= -142 & number.integer <= -49').describe(
  'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
)

export type PilotPowerSchema = typeof PilotPowerSchema.infer

export const CdmaNmrSchema = type({
  'bsid?': BsidSchema,
  channel: ChannelSchema,
  'pilotPower?': PilotPowerSchema,
  pnOffset: PnOffsetSchema,
  '+': 'reject',
}).describe('CDMA Network measurement')

export type CdmaNmrSchema = typeof CdmaNmrSchema.infer

export const CdmaNmrArraySchema = type(type(CdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('CDMA Network measurements')

export type CdmaNmrArraySchema = typeof CdmaNmrArraySchema.infer

export const RegistrationZoneSchema = type('number.integer >= 0 & number.integer <= 4095').describe(
  'CDMA Registration Zone (RZ)',
)

export type RegistrationZoneSchema = typeof RegistrationZoneSchema.infer

export const SidSchema = type('number.integer >= 1 & number.integer <= 32767').describe(
  'System ID (SID)',
)

export type SidSchema = typeof SidSchema.infer

export const CdmaSchema = type({
  'baseLat?': BaseLatSchema,
  'baseLng?': BaseLngSchema,
  bsid: BsidSchema,
  'localId?': CdmaLocalIdSchema,
  nid: NidSchema,
  'nmr?': CdmaNmrArraySchema,
  'pilotPower?': PilotPowerSchema,
  'rz?': RegistrationZoneSchema,
  sid: SidSchema,
  '+': 'reject',
}).describe('CDMA measurement')

export type CdmaSchema = typeof CdmaSchema.infer

export const CellParamsSchema = type('number.integer >= 0 & number.integer <= 127').describe(
  'Cell Parameters ID (CDMA Spreading Code ID)',
)

export type CellParamsSchema = typeof CellParamsSchema.infer

export const ClientInfoSchema = type({
  'firmware?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Device firmware version information'),
  manufacturer: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Manufacturer of the device (hardware)'),
  model: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Model of the device (hardware)'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Name of the client software accessing the HERE API'),
  'platform?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'Software platform information of the device, for example operating system name and version.',
    ),
  version: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'))
    .describe(
      'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
    ),
  '+': 'reject',
}).describe('Information about the client')

export type ClientInfoSchema = typeof ClientInfoSchema.infer

export const EarfcnSchema = type('number.integer >= 0 & number.integer <= 262143').describe(
  'Evolved Absolute Radio Frequency Channel (E-ARFCN)',
)

export type EarfcnSchema = typeof EarfcnSchema.infer

export const ErrorDetailSchema = type({
  'message?': type('string').describe('Localize message'),
  'messagePlaceholders?': 'unknown',
  'messageTemplate?': 'string',
  'source?': type('string').describe('Source of the error, using JSONPath'),
  'title?': type('string').describe('Title for the detail'),
}).describe('Detail about an error')

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  action: type('string').describe('Actionable instructions for the user'),
  cause: type('string').describe('Reason for the error'),
  code: type('string').describe('Error code'),
  correlationId: type('string.uuid').describe('Copy from X-Correlation-ID header for logging'),
  'details?': type(ErrorDetailSchema).array(),
  status: type('number').describe('Equals HTTP status code'),
  title: type('string').describe('Localized error string'),
}).describe('Object wrapper for the error response to a request.')

export type ErrorSchema = typeof ErrorSchema.infer

export const EutranCidSchema = type('number.integer >= 0 & number.integer <= 268435455').describe(
  'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
)

export type EutranCidSchema = typeof EutranCidSchema.infer

export const EutranCidNmrSchema = type(
  'number.integer >= 0 & number.integer <= 268435455',
).describe('E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).')

export type EutranCidNmrSchema = typeof EutranCidNmrSchema.infer

export const GeranCidSchema = type('number.integer >= 0 & number.integer <= 65535').describe(
  'Cell identifier (GERAN CID)',
)

export type GeranCidSchema = typeof GeranCidSchema.infer

export const LacSchema = type('number.integer >= 1 & number.integer <= 65535').describe(
  'Location Area Code (LAC). Note, value 65534 is invalid.',
)

export type LacSchema = typeof LacSchema.infer

export const GsmLocalIdSchema = type({
  bcch: BcchSchema,
  bsic: BsicSchema,
  '+': 'reject',
}).describe('Local identification parameters of GSM serving cell')

export type GsmLocalIdSchema = typeof GsmLocalIdSchema.infer

export const MccSchema = type('number.integer >= 200 & number.integer <= 999').describe(
  'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
)

export type MccSchema = typeof MccSchema.infer

export const MncSchema = type('number.integer >= 0 & number.integer <= 999').describe(
  'Mobile Network Code (MNC).',
)

export type MncSchema = typeof MncSchema.infer

export const GsmNmrGlobalIdSchema = type({
  cid: GeranCidSchema,
  lac: LacSchema,
  '+': 'reject',
}).describe(
  'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
)

export type GsmNmrGlobalIdSchema = typeof GsmNmrGlobalIdSchema.infer

export const RxLevelSchema = type('number.integer >= -110 & number.integer <= -25').describe(
  'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
)

export type RxLevelSchema = typeof RxLevelSchema.infer

export const GsmNmrSchema = type({
  bcch: BcchSchema,
  bsic: BsicSchema,
  'globalIdentity?': GsmNmrGlobalIdSchema,
  'rxLevel?': RxLevelSchema,
  '+': 'reject',
}).describe('GSM Network measurements.\n')

export type GsmNmrSchema = typeof GsmNmrSchema.infer

export const GsmNmrArraySchema = type(type(GsmNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('GSM Network measurements')

export type GsmNmrArraySchema = typeof GsmNmrArraySchema.infer

export const GsmTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 63').describe(
  'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
)

export type GsmTimingAdvanceSchema = typeof GsmTimingAdvanceSchema.infer

export const GsmSchema = type({
  cid: GeranCidSchema,
  lac: LacSchema,
  'localId?': GsmLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': GsmNmrArraySchema,
  'rxLevel?': RxLevelSchema,
  'ta?': GsmTimingAdvanceSchema,
  '+': 'reject',
}).describe('GSM measurement')

export type GsmSchema = typeof GsmSchema.infer

export const LatitudeSchema = type('number >= -90 & number <= 90').describe(
  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
)

export type LatitudeSchema = typeof LatitudeSchema.infer

export const PciSchema = type('number.integer >= 0 & number.integer <= 503').describe(
  'Physical Cell Identity (PCI)',
)

export type PciSchema = typeof PciSchema.infer

export const LteLocalIdSchema = type({
  earfcn: EarfcnSchema,
  pci: PciSchema,
  '+': 'reject',
}).describe('Local identification parameters of LTE serving cell')

export type LteLocalIdSchema = typeof LteLocalIdSchema.infer

export const RsrpSchema = type('number.integer >= -140 & number.integer <= -44').describe(
  'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
)

export type RsrpSchema = typeof RsrpSchema.infer

export const RsrqSchema = type('number >= -19.5 & number <= -3').describe(
  'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
)

export type RsrqSchema = typeof RsrqSchema.infer

export const LteNmrSchema = type({
  'cid?': EutranCidSchema,
  earfcn: EarfcnSchema,
  pci: PciSchema,
  'rsrp?': RsrpSchema,
  'rsrq?': RsrqSchema,
  '+': 'reject',
}).describe('LTE Network measurement')

export type LteNmrSchema = typeof LteNmrSchema.infer

export const LteNmrArraySchema = type(type(LteNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('LTE Network measurements')

export type LteNmrArraySchema = typeof LteNmrArraySchema.infer

export const LteTimingAdvanceSchema = type('number.integer >= 0 & number.integer <= 1282').describe(
  'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
)

export type LteTimingAdvanceSchema = typeof LteTimingAdvanceSchema.infer

export const TacSchema = type('number.integer >= 0 & number.integer <= 65535').describe(
  'Tracking Area Code (TAC)',
)

export type TacSchema = typeof TacSchema.infer

export const LteSchema = type({
  cid: EutranCidSchema,
  'localId?': LteLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': LteNmrArraySchema,
  'rsrp?': RsrpSchema,
  'rsrq?': RsrqSchema,
  'ta?': LteTimingAdvanceSchema,
  'tac?': TacSchema,
  '+': 'reject',
}).describe('LTE measurement')

export type LteSchema = typeof LteSchema.infer

export const UtranCidSchema = type('number.integer >= 0 & number.integer <= 268435455').describe(
  'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
)

export type UtranCidSchema = typeof UtranCidSchema.infer

export const UarfcnSchema = type('number.integer >= 0 & number.integer <= 16383').describe(
  'UTRAN Absolute Radio Frequency (U-ARFCN)',
)

export type UarfcnSchema = typeof UarfcnSchema.infer

export const TdscdmaLocalIdSchema = type({
  cellParams: CellParamsSchema,
  uarfcn: UarfcnSchema,
  '+': 'reject',
}).describe('Local identification parameters of TD-SCDMA serving cell')

export type TdscdmaLocalIdSchema = typeof TdscdmaLocalIdSchema.infer

export const PathlossSchema = type('number.integer >= 46 & number.integer <= 158').describe(
  'UTRAN pathloss (dBm)',
)

export type PathlossSchema = typeof PathlossSchema.infer

export const RscpSchema = type('number.integer >= -120 & number.integer <= -25').describe(
  'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
)

export type RscpSchema = typeof RscpSchema.infer

export const TdscdmaNmrSchema = type({
  cellParams: CellParamsSchema,
  'cid?': UtranCidSchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  uarfcn: UarfcnSchema,
  '+': 'reject',
}).describe('TD-SCDMA Network measurement')

export type TdscdmaNmrSchema = typeof TdscdmaNmrSchema.infer

export const TdscdmaNmrArraySchema = type(type(TdscdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.')

export type TdscdmaNmrArraySchema = typeof TdscdmaNmrArraySchema.infer

export const TdscdmaTimingAdvanceSchema = type(
  'number.integer >= 0 & number.integer <= 1530',
).describe(
  'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
)

export type TdscdmaTimingAdvanceSchema = typeof TdscdmaTimingAdvanceSchema.infer

export const TdscdmaSchema = type({
  cid: UtranCidSchema,
  'lac?': LacSchema,
  'localId?': TdscdmaLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': TdscdmaNmrArraySchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  'ta?': TdscdmaTimingAdvanceSchema,
  '+': 'reject',
}).describe('TD-SCDMA measurement.')

export type TdscdmaSchema = typeof TdscdmaSchema.infer

export const PscSchema = type('number.integer >= 0 & number.integer <= 511').describe(
  'Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).',
)

export type PscSchema = typeof PscSchema.infer

export const UarfcndlSchema = type('number.integer >= 0 & number.integer <= 16383').describe(
  'UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)',
)

export type UarfcndlSchema = typeof UarfcndlSchema.infer

export const WcdmaLocalIdSchema = type({
  psc: PscSchema,
  uarfcndl: UarfcndlSchema,
  '+': 'reject',
}).describe('Local identification parameters of WCDMA serving cell')

export type WcdmaLocalIdSchema = typeof WcdmaLocalIdSchema.infer

export const WcdmaNmrSchema = type({
  'cid?': UtranCidSchema,
  'pathloss?': PathlossSchema,
  psc: PscSchema,
  'rscp?': RscpSchema,
  uarfcndl: UarfcndlSchema,
  '+': 'reject',
}).describe('WCDMA Network measurement')

export type WcdmaNmrSchema = typeof WcdmaNmrSchema.infer

export const WcdmaNmrArraySchema = type(type(WcdmaNmrSchema).array())
  .and(type('1 <= unknown[] <= 32'))
  .describe('WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.')

export type WcdmaNmrArraySchema = typeof WcdmaNmrArraySchema.infer

export const WcdmaSchema = type({
  cid: UtranCidSchema,
  'lac?': LacSchema,
  'localId?': WcdmaLocalIdSchema,
  mcc: MccSchema,
  mnc: MncSchema,
  'nmr?': WcdmaNmrArraySchema,
  'pathloss?': PathlossSchema,
  'rscp?': RscpSchema,
  '+': 'reject',
}).describe('WCDMA measurement')

export type WcdmaSchema = typeof WcdmaSchema.infer

export const RssSchema = type('number.integer >= -128 & number.integer <= 0').describe(
  'Received signal level (dBm) at the terminal',
)

export type RssSchema = typeof RssSchema.infer

export const WlanLocateSchema = type({
  mac: type('string')
    .and(/^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$/)
    .describe(
      'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
    ),
  'rss?': RssSchema,
  '+': 'reject',
}).describe('WLAN measurement')

export type WlanLocateSchema = typeof WlanLocateSchema.infer

export const LocateSchema = type({
  'cdma?': type(type(CdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('CDMA cells (CDMA2000)'),
  'client?': ClientInfoSchema,
  'gsm?': type(type(GsmSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('GSM cells (GERAN)'),
  'lte?': type(type(LteSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('LTE cells (E-UTRA, 4G)'),
  'tdscdma?': type(type(TdscdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
  'wcdma?': type(type(WcdmaSchema).array())
    .and(type('1 <= unknown[] <= 16'))
    .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
  'wlan?': type(type(WlanLocateSchema).array())
    .and(type('1 <= unknown[] <= 256'))
    .describe(
      'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
    ),
  '+': 'reject',
}).describe(
  'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
)

export type LocateSchema = typeof LocateSchema.infer

export const LongitudeSchema = type('number >= -180 & number <= 180').describe(
  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
)

export type LongitudeSchema = typeof LongitudeSchema.infer

export const PositionLocateSchema = type({
  accuracy: type('number >= 1').describe(
    'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
  ),
  'alt?': type('number').describe(
    'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
  ),
  'altAccuracy?': type('number >= 1').describe(
    'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
  ),
  lat: LatitudeSchema,
  lng: LongitudeSchema,
}).describe('Object containing information on a location where a measurement was taken.')

export type PositionLocateSchema = typeof PositionLocateSchema.infer

export const UtranCidNmrSchema = type('number.integer >= 0 & number.integer <= 268435455').describe(
  'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).',
)

export type UtranCidNmrSchema = typeof UtranCidNmrSchema.infer
