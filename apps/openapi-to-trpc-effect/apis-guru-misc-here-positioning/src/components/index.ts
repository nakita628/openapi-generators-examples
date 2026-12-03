import { Schema } from 'effect'

export const ApiHealthStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Health status of API', jsonSchemaExamples: ['OK'] }),
  ),
})

export type ApiHealthStatusSchema = Schema.Schema.Type<typeof ApiHealthStatusSchema>

export const ApiVersionSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of API', jsonSchemaExamples: ['2.0.3'] }),
  ),
  serviceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the Service',
      jsonSchemaExamples: ['2.0.20'],
    }),
  ),
})

export type ApiVersionSchema = Schema.Schema.Type<typeof ApiVersionSchema>

export const AuthErrorSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  error_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed information about the error' }),
  ),
}).annotate({
  description: 'Error object reported in case of authentication or authorization errors.',
  jsonSchemaExamples: [
    { error: 'Unauthorized', error_description: 'ApiKey invalid. ApiKey not found.' },
  ],
})

export type AuthErrorSchema = Schema.Schema.Type<typeof AuthErrorSchema>

export const BaseLatSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(-90),
  Schema.isLessThanOrEqualTo(90),
).annotate({ description: 'Base station latitude', jsonSchemaExamples: [40.689249] })

export type BaseLatSchema = Schema.Schema.Type<typeof BaseLatSchema>

export const BaseLngSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(-180),
  Schema.isLessThanOrEqualTo(180),
).annotate({ description: 'Base station longitude', jsonSchemaExamples: [-74.0445] })

export type BaseLngSchema = Schema.Schema.Type<typeof BaseLngSchema>

export const BcchSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1023),
).annotate({
  description:
    'Broadcast Control Channel (BCCH, synonymous to ARFCN = Absolute Radio Frequency Channel)',
  jsonSchemaExamples: [82],
})

export type BcchSchema = Schema.Schema.Type<typeof BcchSchema>

export const BsicSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(63),
).annotate({
  description: 'Base Station Identity Code (BSIC, for instance, color code)',
  jsonSchemaExamples: [6],
})

export type BsicSchema = Schema.Schema.Type<typeof BsicSchema>

export const BsidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ description: 'Base Station ID (CDMA BSID, BID)', jsonSchemaExamples: [8584] })

export type BsidSchema = Schema.Schema.Type<typeof BsidSchema>

export const ChannelSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(2047),
).annotate({ description: 'CDMA channel frequency', jsonSchemaExamples: [1] })

export type ChannelSchema = Schema.Schema.Type<typeof ChannelSchema>

export const PnOffsetSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(511),
).annotate({
  description:
    'Pseudonoise offset. This field and CDMA channel frequency together allow for the locally unique identification of the cell.\n',
  jsonSchemaExamples: [357],
})

export type PnOffsetSchema = Schema.Schema.Type<typeof PnOffsetSchema>

export const CdmaLocalIdSchema = Schema.StructWithRest(
  Schema.Struct({ channel: ChannelSchema, pnOffset: PnOffsetSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['channel', 'pnOffset'].includes(key)),
    ),
  )
  .annotate({
    description: 'Local identification parameters of CDMA serving cell',
    jsonSchemaExamples: [{ channel: 0, pnOffset: 247 }],
  })

export type CdmaLocalIdSchema = Schema.Schema.Type<typeof CdmaLocalIdSchema>

export const NidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ description: 'Network ID (NID)', jsonSchemaExamples: [10] })

export type NidSchema = Schema.Schema.Type<typeof NidSchema>

export const PilotPowerSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-142),
  Schema.isLessThanOrEqualTo(-49),
).annotate({
  description:
    'Pilot Power (dBm). If Pilot Power is not available directly, it needs to be calculated from Total Power in the band and Pilot Strength with respect to the Total Power. Pilot power less than -142dBm should be mapped to -142. Pilot power greater than -49dBm should be mapped to -49.\n',
  jsonSchemaExamples: [-99],
})

export type PilotPowerSchema = Schema.Schema.Type<typeof PilotPowerSchema>

export const CdmaNmrSchema = Schema.StructWithRest(
  Schema.Struct({
    bsid: Schema.optionalKey(BsidSchema),
    channel: ChannelSchema,
    pilotPower: Schema.optionalKey(PilotPowerSchema),
    pnOffset: PnOffsetSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bsid', 'channel', 'pilotPower', 'pnOffset'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'CDMA Network measurement',
    jsonSchemaExamples: [{ channel: 0, pnOffset: 357 }],
  })

export type CdmaNmrSchema = Schema.Schema.Type<typeof CdmaNmrSchema>

export const CdmaNmrArraySchema = Schema.Array(CdmaNmrSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'CDMA Network measurements',
    jsonSchemaExamples: [
      [
        { channel: 0, pnOffset: 357 },
        { channel: 0, pnOffset: 366 },
      ],
    ],
  })

export type CdmaNmrArraySchema = Schema.Schema.Type<typeof CdmaNmrArraySchema>

export const RegistrationZoneSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(4095),
).annotate({ description: 'CDMA Registration Zone (RZ)', jsonSchemaExamples: [1234] })

export type RegistrationZoneSchema = Schema.Schema.Type<typeof RegistrationZoneSchema>

export const SidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(32767),
).annotate({ description: 'System ID (SID)', jsonSchemaExamples: [4162] })

export type SidSchema = Schema.Schema.Type<typeof SidSchema>

export const CdmaSchema = Schema.StructWithRest(
  Schema.Struct({
    baseLat: Schema.optionalKey(BaseLatSchema),
    baseLng: Schema.optionalKey(BaseLngSchema),
    bsid: BsidSchema,
    localId: Schema.optionalKey(CdmaLocalIdSchema),
    nid: NidSchema,
    nmr: Schema.optionalKey(CdmaNmrArraySchema),
    pilotPower: Schema.optionalKey(PilotPowerSchema),
    rz: Schema.optionalKey(RegistrationZoneSchema),
    sid: SidSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['baseLat', 'baseLng', 'bsid', 'localId', 'nid', 'nmr', 'pilotPower', 'rz', 'sid'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description: 'CDMA measurement',
    jsonSchemaExamples: [
      {
        bsid: 8583,
        localId: { channel: 0, pnOffset: 247 },
        nid: 10,
        nmr: [
          { channel: 0, pnOffset: 357 },
          { channel: 0, pnOffset: 366 },
        ],
        sid: 4162,
      },
    ],
  })

export type CdmaSchema = Schema.Schema.Type<typeof CdmaSchema>

export const CellParamsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(127),
).annotate({ description: 'Cell Parameters ID (CDMA Spreading Code ID)', jsonSchemaExamples: [86] })

export type CellParamsSchema = Schema.Schema.Type<typeof CellParamsSchema>

export const ClientInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    firmware: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Device firmware version information',
        jsonSchemaExamples: ['G506FXX453J1'],
      }),
    ),
    manufacturer: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Manufacturer of the device (hardware)',
      jsonSchemaExamples: ['Lemon'],
    }),
    model: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Model of the device (hardware)',
      jsonSchemaExamples: ['Flagship X1'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Name of the client software accessing the HERE API',
      jsonSchemaExamples: ['FinderApp'],
    }),
    platform: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({
        description:
          'Software platform information of the device, for example operating system name and version.',
        jsonSchemaExamples: ['Android 7.0'],
      }),
    ),
    version: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 13, {
        expected: 'a string of at most 13 characters',
      }),
    ).annotate({
      description:
        'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
      jsonSchemaExamples: ['2.0.31'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['firmware', 'manufacturer', 'model', 'name', 'platform', 'version'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Information about the client',
    jsonSchemaExamples: [
      { manufacturer: 'Lemon', model: 'Flagship X1', name: 'FinderApp', version: '2.0.31' },
    ],
  })

export type ClientInfoSchema = Schema.Schema.Type<typeof ClientInfoSchema>

export const EarfcnSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(262143),
).annotate({
  description: 'Evolved Absolute Radio Frequency Channel (E-ARFCN)',
  jsonSchemaExamples: [6300],
})

export type EarfcnSchema = Schema.Schema.Type<typeof EarfcnSchema>

export const ErrorDetailSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Localize message',
      jsonSchemaExamples: ['Size must be between 3 and 64'],
    }),
  ),
  messagePlaceholders: Schema.optionalKey(Schema.Unknown),
  messageTemplate: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['validation.constraint.between'] }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source of the error, using JSONPath',
      jsonSchemaExamples: ['$.data.attributes[0].size'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title for the detail',
      jsonSchemaExamples: ['Invalid size value'],
    }),
  ),
}).annotate({ description: 'Detail about an error' })

export type ErrorDetailSchema = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  action: Schema.String.annotate({ description: 'Actionable instructions for the user' }),
  cause: Schema.String.annotate({
    description: 'Reason for the error',
    jsonSchemaExamples: ['The input data in question does not meet validation rules'],
  }),
  code: Schema.String.annotate({ description: 'Error code', jsonSchemaExamples: ['E606101'] }),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Copy from X-Correlation-ID header for logging',
    jsonSchemaExamples: ['4199533b-6290-41db-8d79-edf4f4019a74'],
  }),
  details: Schema.optionalKey(Schema.Array(ErrorDetailSchema)),
  status: Schema.Number.annotate({
    description: 'Equals HTTP status code',
    jsonSchemaExamples: [400],
  }),
  title: Schema.String.annotate({
    description: 'Localized error string',
    jsonSchemaExamples: ['Input data failed validation'],
  }),
}).annotate({
  description: 'Object wrapper for the error response to a request.',
  jsonSchemaExamples: [
    {
      action: 'Actionable instructions for the user',
      cause: 'The input data in question does not meet validation rules',
      code: 'E606101',
      correlationId: '4199533b-6290-41db-8d79-edf4f4019a74',
      details: [
        {
          message: 'Size must be between 3 and 64',
          messagePlaceholders: { field: 'size', max: 64, min: 3 },
          messageTemplate: 'validation.constraint.between',
          source: '$.data.attributes[0].size',
          title: 'Invalid size value',
        },
      ],
      status: 400,
      title: 'Input data failed validation',
    },
  ],
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const EutranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({
  description:
    'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID). MCC + MNC + CID uniquely identifies the LTE cell, TAC is optional.\n',
  jsonSchemaExamples: [2898945],
})

export type EutranCidSchema = Schema.Schema.Type<typeof EutranCidSchema>

export const EutranCidNmrSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({
  description: 'E-UTRA Cell Identifier (UC-Id), 28 bits (20 bits eNodeB and 8 bits Cell ID).',
  jsonSchemaExamples: [2898945],
})

export type EutranCidNmrSchema = Schema.Schema.Type<typeof EutranCidNmrSchema>

export const GeranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ description: 'Cell identifier (GERAN CID)', jsonSchemaExamples: [16503] })

export type GeranCidSchema = Schema.Schema.Type<typeof GeranCidSchema>

export const LacSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535),
).annotate({
  description: 'Location Area Code (LAC). Note, value 65534 is invalid.',
  jsonSchemaExamples: [5126],
})

export type LacSchema = Schema.Schema.Type<typeof LacSchema>

export const GsmLocalIdSchema = Schema.StructWithRest(
  Schema.Struct({ bcch: BcchSchema, bsic: BsicSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['bcch', 'bsic'].includes(key))),
  )
  .annotate({
    description: 'Local identification parameters of GSM serving cell',
    jsonSchemaExamples: [{ bcch: 80, bsic: 5 }],
  })

export type GsmLocalIdSchema = Schema.Schema.Type<typeof GsmLocalIdSchema>

export const MccSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(200),
  Schema.isLessThanOrEqualTo(999),
).annotate({
  description:
    'Mobile Country Code (MCC). Note: 0xx is for test networks, 1xx and 8xx are not used\n',
  jsonSchemaExamples: [262],
})

export type MccSchema = Schema.Schema.Type<typeof MccSchema>

export const MncSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(999),
).annotate({ description: 'Mobile Network Code (MNC).', jsonSchemaExamples: [2] })

export type MncSchema = Schema.Schema.Type<typeof MncSchema>

export const GsmNmrGlobalIdSchema = Schema.StructWithRest(
  Schema.Struct({ cid: GeranCidSchema, lac: LacSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['cid', 'lac'].includes(key))),
  )
  .annotate({
    description:
      'The `lac` and `cid` parameters of global ID for GSM neighbor measurement. They should be from the same PLMN (MCC+MNC) as the serving cell.\n',
  })

export type GsmNmrGlobalIdSchema = Schema.Schema.Type<typeof GsmNmrGlobalIdSchema>

export const RxLevelSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-110),
  Schema.isLessThanOrEqualTo(-25),
).annotate({
  description:
    'Received Signal power (dBm). Power less than -110dBm should be mapped to -110. Power greater than -25dBm should be mapped to -25.\n',
  jsonSchemaExamples: [-77],
})

export type RxLevelSchema = Schema.Schema.Type<typeof RxLevelSchema>

export const GsmNmrSchema = Schema.StructWithRest(
  Schema.Struct({
    bcch: BcchSchema,
    bsic: BsicSchema,
    globalIdentity: Schema.optionalKey(GsmNmrGlobalIdSchema),
    rxLevel: Schema.optionalKey(RxLevelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bcch', 'bsic', 'globalIdentity', 'rxLevel'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'GSM Network measurements.\n',
    jsonSchemaExamples: [{ bcch: 82, bsic: 6 }],
  })

export type GsmNmrSchema = Schema.Schema.Type<typeof GsmNmrSchema>

export const GsmNmrArraySchema = Schema.Array(GsmNmrSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'GSM Network measurements',
    jsonSchemaExamples: [[{ bcch: 82, bsic: 6 }]],
  })

export type GsmNmrArraySchema = Schema.Schema.Type<typeof GsmNmrArraySchema>

export const GsmTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(63),
).annotate({
  description:
    'Timing advance (TA). Expressed in the units of GSM bits equaling to 48/13 μs ~ 1107 meters.',
  jsonSchemaExamples: [3],
})

export type GsmTimingAdvanceSchema = Schema.Schema.Type<typeof GsmTimingAdvanceSchema>

export const GsmSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: GeranCidSchema,
    lac: LacSchema,
    localId: Schema.optionalKey(GsmLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Schema.optionalKey(GsmNmrArraySchema),
    rxLevel: Schema.optionalKey(RxLevelSchema),
    ta: Schema.optionalKey(GsmTimingAdvanceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cid', 'lac', 'localId', 'mcc', 'mnc', 'nmr', 'rxLevel', 'ta'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'GSM measurement',
    jsonSchemaExamples: [
      {
        cid: 16504,
        lac: 5126,
        localId: { bcch: 80, bsic: 5 },
        mcc: 262,
        mnc: 1,
        nmr: [
          { bcch: 82, bsic: 6 },
          { bcch: 85, bsic: 7 },
          { bcch: 93, bsic: 12 },
          { bcch: 88, bsic: 13 },
          { bcch: 88, bsic: 19 },
        ],
      },
    ],
  })

export type GsmSchema = Schema.Schema.Type<typeof GsmSchema>

export const LatitudeSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(-90),
  Schema.isLessThanOrEqualTo(90),
).annotate({
  description: 'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
  jsonSchemaExamples: [61.4706194],
})

export type LatitudeSchema = Schema.Schema.Type<typeof LatitudeSchema>

export const PciSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(503),
).annotate({ description: 'Physical Cell Identity (PCI)', jsonSchemaExamples: [237] })

export type PciSchema = Schema.Schema.Type<typeof PciSchema>

export const LteLocalIdSchema = Schema.StructWithRest(
  Schema.Struct({ earfcn: EarfcnSchema, pci: PciSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['earfcn', 'pci'].includes(key)),
    ),
  )
  .annotate({
    description: 'Local identification parameters of LTE serving cell',
    jsonSchemaExamples: [{ earfcn: 6300, pci: 123 }],
  })

export type LteLocalIdSchema = Schema.Schema.Type<typeof LteLocalIdSchema>

export const RsrpSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-140),
  Schema.isLessThanOrEqualTo(-44),
).annotate({
  description:
    'Reference Signal Received Power (RSRP) in dBm. Power less than -140dBm should be mapped to -140. Power greater than -44dBm should be mapped to -44.\n',
  jsonSchemaExamples: [-95],
})

export type RsrpSchema = Schema.Schema.Type<typeof RsrpSchema>

export const RsrqSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(-19.5),
  Schema.isLessThanOrEqualTo(-3),
).annotate({
  description:
    'Reference Signal Received Quality (RSRQ) in dBm. Values less than -19.5dB should be mapped to -19.5, and values greater than -3dB should be mapped to -3dB.\n',
  jsonSchemaExamples: [-12],
})

export type RsrqSchema = Schema.Schema.Type<typeof RsrqSchema>

export const LteNmrSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: Schema.optionalKey(EutranCidSchema),
    earfcn: EarfcnSchema,
    pci: PciSchema,
    rsrp: Schema.optionalKey(RsrpSchema),
    rsrq: Schema.optionalKey(RsrqSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cid', 'earfcn', 'pci', 'rsrp', 'rsrq'].includes(key)),
    ),
  )
  .annotate({
    description: 'LTE Network measurement',
    jsonSchemaExamples: [{ earfcn: 6300, pci: 237, rsrp: -95, rsrq: -12 }],
  })

export type LteNmrSchema = Schema.Schema.Type<typeof LteNmrSchema>

export const LteNmrArraySchema = Schema.Array(LteNmrSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'LTE Network measurements',
    jsonSchemaExamples: [
      [
        { earfcn: 6300, pci: 237 },
        { earfcn: 6300, pci: 442 },
      ],
    ],
  })

export type LteNmrArraySchema = Schema.Schema.Type<typeof LteNmrArraySchema>

export const LteTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1282),
).annotate({
  description:
    'Timing Advance. Expressed in the units of 16*Ts (16 Basic time units) = 16/(15000*2048) seconds ~ 156meters. For reference see 3GPP TS 36.213 and 36.211.\n',
  jsonSchemaExamples: [40],
})

export type LteTimingAdvanceSchema = Schema.Schema.Type<typeof LteTimingAdvanceSchema>

export const TacSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(65535),
).annotate({ description: 'Tracking Area Code (TAC)', jsonSchemaExamples: [1] })

export type TacSchema = Schema.Schema.Type<typeof TacSchema>

export const LteSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: EutranCidSchema,
    localId: Schema.optionalKey(LteLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Schema.optionalKey(LteNmrArraySchema),
    rsrp: Schema.optionalKey(RsrpSchema),
    rsrq: Schema.optionalKey(RsrqSchema),
    ta: Schema.optionalKey(LteTimingAdvanceSchema),
    tac: Schema.optionalKey(TacSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cid', 'localId', 'mcc', 'mnc', 'nmr', 'rsrp', 'rsrq', 'ta', 'tac'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'LTE measurement',
    jsonSchemaExamples: [
      {
        cid: 2898945,
        localId: { earfcn: 6300, pci: 123 },
        mcc: 262,
        mnc: 2,
        nmr: [
          { earfcn: 6300, pci: 237 },
          { earfcn: 6300, pci: 442 },
        ],
      },
    ],
  })

export type LteSchema = Schema.Schema.Type<typeof LteSchema>

export const UtranCidSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({
  description:
    'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID). MCC + MNC + CID uniquely identifies the WCDMA cell, LAC is optional.\n',
  jsonSchemaExamples: [14674663],
})

export type UtranCidSchema = Schema.Schema.Type<typeof UtranCidSchema>

export const UarfcnSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(16383),
).annotate({ description: 'UTRAN Absolute Radio Frequency (U-ARFCN)', jsonSchemaExamples: [10100] })

export type UarfcnSchema = Schema.Schema.Type<typeof UarfcnSchema>

export const TdscdmaLocalIdSchema = Schema.StructWithRest(
  Schema.Struct({ cellParams: CellParamsSchema, uarfcn: UarfcnSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cellParams', 'uarfcn'].includes(key)),
    ),
  )
  .annotate({
    description: 'Local identification parameters of TD-SCDMA serving cell',
    jsonSchemaExamples: [{ cellParams: 56, uarfcn: 10101 }],
  })

export type TdscdmaLocalIdSchema = Schema.Schema.Type<typeof TdscdmaLocalIdSchema>

export const PathlossSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(46),
  Schema.isLessThanOrEqualTo(158),
).annotate({ description: 'UTRAN pathloss (dBm)', jsonSchemaExamples: [80] })

export type PathlossSchema = Schema.Schema.Type<typeof PathlossSchema>

export const RscpSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-120),
  Schema.isLessThanOrEqualTo(-25),
).annotate({
  description:
    'Received Signal Code Power (RSCP) in dBm. Power less than -120dBm should be mapped to -120. Power greater than -25dBm should be mapped to -25.\n',
  jsonSchemaExamples: [-50],
})

export type RscpSchema = Schema.Schema.Type<typeof RscpSchema>

export const TdscdmaNmrSchema = Schema.StructWithRest(
  Schema.Struct({
    cellParams: CellParamsSchema,
    cid: Schema.optionalKey(UtranCidSchema),
    pathloss: Schema.optionalKey(PathlossSchema),
    rscp: Schema.optionalKey(RscpSchema),
    uarfcn: UarfcnSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cellParams', 'cid', 'pathloss', 'rscp', 'uarfcn'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'TD-SCDMA Network measurement',
    jsonSchemaExamples: [{ cellParams: 86, pathloss: 80, rcsp: -50, uarfcn: 10100 }],
  })

export type TdscdmaNmrSchema = Schema.Schema.Type<typeof TdscdmaNmrSchema>

export const TdscdmaNmrArraySchema = Schema.Array(TdscdmaNmrSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'TD-SCDMA Network measurements. Maximum of 8 distinct uarfcn frequencies.',
    jsonSchemaExamples: [
      [
        { cellParams: 86, uarfcn: 10100 },
        { cellParams: 14, uarfcn: 10121 },
      ],
    ],
  })

export type TdscdmaNmrArraySchema = Schema.Schema.Type<typeof TdscdmaNmrArraySchema>

export const TdscdmaTimingAdvanceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(1530),
).annotate({
  description:
    'Timing advance (TA). Round-Trip distance presented in the units of 4*c/7.68e6 ~156 meters. That is, the scaling factor is 4 times the chip length at chip rate of 7.68 Mchips/s. Note that at chip rates 1.28 Mchips/s and 3.84 Mchips/s you need to scale according to chip length of 7.68 Mchips/s, that is, multiply by 6 or 2 if needed.\n',
  jsonSchemaExamples: [20],
})

export type TdscdmaTimingAdvanceSchema = Schema.Schema.Type<typeof TdscdmaTimingAdvanceSchema>

export const TdscdmaSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: UtranCidSchema,
    lac: Schema.optionalKey(LacSchema),
    localId: Schema.optionalKey(TdscdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Schema.optionalKey(TdscdmaNmrArraySchema),
    pathloss: Schema.optionalKey(PathlossSchema),
    rscp: Schema.optionalKey(RscpSchema),
    ta: Schema.optionalKey(TdscdmaTimingAdvanceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cid', 'lac', 'localId', 'mcc', 'mnc', 'nmr', 'pathloss', 'rscp', 'ta'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'TD-SCDMA measurement.',
    jsonSchemaExamples: [
      {
        cid: 18563770,
        localId: { cellParams: 56, uarfcn: 10101 },
        mcc: 460,
        mnc: 0,
        nmr: [
          { cellParams: 86, uarfcn: 10100 },
          { cellParams: 14, uarfcn: 10121 },
        ],
      },
    ],
  })

export type TdscdmaSchema = Schema.Schema.Type<typeof TdscdmaSchema>

export const PscSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(511),
).annotate({
  description: 'Primary Scrambling Code (PSC, Primary CPICH, Primary Control Pilot Channel).',
  jsonSchemaExamples: [149],
})

export type PscSchema = Schema.Schema.Type<typeof PscSchema>

export const UarfcndlSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(16383),
).annotate({
  description: 'UTRAN Absolute Radio Frequency Downlink (UARFCN-DL)',
  jsonSchemaExamples: [10786],
})

export type UarfcndlSchema = Schema.Schema.Type<typeof UarfcndlSchema>

export const WcdmaLocalIdSchema = Schema.StructWithRest(
  Schema.Struct({ psc: PscSchema, uarfcndl: UarfcndlSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['psc', 'uarfcndl'].includes(key)),
    ),
  )
  .annotate({
    description: 'Local identification parameters of WCDMA serving cell',
    jsonSchemaExamples: [{ psc: 140, uarfcndl: 10780 }],
  })

export type WcdmaLocalIdSchema = Schema.Schema.Type<typeof WcdmaLocalIdSchema>

export const WcdmaNmrSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: Schema.optionalKey(UtranCidSchema),
    pathloss: Schema.optionalKey(PathlossSchema),
    psc: PscSchema,
    rscp: Schema.optionalKey(RscpSchema),
    uarfcndl: UarfcndlSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cid', 'pathloss', 'psc', 'rscp', 'uarfcndl'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'WCDMA Network measurement',
    jsonSchemaExamples: [{ pathloss: 80, psc: 149, rcsp: -50, uarfcndl: 10786 }],
  })

export type WcdmaNmrSchema = Schema.Schema.Type<typeof WcdmaNmrSchema>

export const WcdmaNmrArraySchema = Schema.Array(WcdmaNmrSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(32))
  .annotate({
    description: 'WCDMA Network measurements. Maximum of 8 distinct uarfcndl frequencies.',
    jsonSchemaExamples: [
      [
        { psc: 149, uarfcndl: 10786 },
        { psc: 211, uarfcndl: 10762 },
      ],
    ],
  })

export type WcdmaNmrArraySchema = Schema.Schema.Type<typeof WcdmaNmrArraySchema>

export const WcdmaSchema = Schema.StructWithRest(
  Schema.Struct({
    cid: UtranCidSchema,
    lac: Schema.optionalKey(LacSchema),
    localId: Schema.optionalKey(WcdmaLocalIdSchema),
    mcc: MccSchema,
    mnc: MncSchema,
    nmr: Schema.optionalKey(WcdmaNmrArraySchema),
    pathloss: Schema.optionalKey(PathlossSchema),
    rscp: Schema.optionalKey(RscpSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cid', 'lac', 'localId', 'mcc', 'mnc', 'nmr', 'pathloss', 'rscp'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'WCDMA measurement',
    jsonSchemaExamples: [
      {
        cid: 14674663,
        localId: { psc: 140, uarfcndl: 10780 },
        mcc: 262,
        mnc: 7,
        nmr: [
          { psc: 149, uarfcndl: 10786 },
          { psc: 211, uarfcndl: 10762 },
        ],
      },
    ],
  })

export type WcdmaSchema = Schema.Schema.Type<typeof WcdmaSchema>

export const RssSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-128),
  Schema.isLessThanOrEqualTo(0),
).annotate({
  description: 'Received signal level (dBm) at the terminal',
  jsonSchemaExamples: [-76],
})

export type RssSchema = Schema.Schema.Type<typeof RssSchema>

export const WlanLocateSchema = Schema.StructWithRest(
  Schema.Struct({
    mac: Schema.String.check(
      Schema.isPattern(/^((([0-9a-fA-F]{2}:){5})|(([0-9a-fA-F]{2}-){5}))[0-9a-fA-F]{2}$/),
    ).annotate({
      description:
        'The MAC address of the WLAN access point. MAC-48 address with colon (:) or hyphen (-) separators, upper or lower case hex digits. Note that if the SSID contains postfix "_nomap", the AP should not be used for positioning.\n',
      jsonSchemaExamples: ['A0-E4-53-20-66-AD'],
    }),
    rss: Schema.optionalKey(RssSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['mac', 'rss'].includes(key))),
  )
  .annotate({ description: 'WLAN measurement', jsonSchemaExamples: [{ mac: '8C-1A-BF-20-66-AD' }] })

export type WlanLocateSchema = Schema.Schema.Type<typeof WlanLocateSchema>

export const LocateSchema = Schema.StructWithRest(
  Schema.Struct({
    cdma: Schema.optionalKey(
      Schema.Array(CdmaSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(16))
        .annotate({ description: 'CDMA cells (CDMA2000)' }),
    ),
    client: Schema.optionalKey(ClientInfoSchema),
    gsm: Schema.optionalKey(
      Schema.Array(GsmSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(16))
        .annotate({ description: 'GSM cells (GERAN)' }),
    ),
    lte: Schema.optionalKey(
      Schema.Array(LteSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(16))
        .annotate({ description: 'LTE cells (E-UTRA, 4G)' }),
    ),
    tdscdma: Schema.optionalKey(
      Schema.Array(TdscdmaSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(16))
        .annotate({ description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)' }),
    ),
    wcdma: Schema.optionalKey(
      Schema.Array(WcdmaSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(16))
        .annotate({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' }),
    ),
    wlan: Schema.optionalKey(
      Schema.Array(WlanLocateSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(256))
        .annotate({
          description:
            'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cdma', 'client', 'gsm', 'lte', 'tdscdma', 'wcdma', 'wlan'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Object wrapping the location data submitted in a request for a position. At least one of `gsm`, `wcdma`, `tdscdma`, `lte`, `cdma`, or `wlan` elements is required. Array elements should be unique within the request.\n',
    jsonSchemaExamples: [
      {
        client: {
          manufacturer: 'Lemon',
          model: 'Flagship X1',
          name: 'FinderApp',
          version: '2.0.31',
        },
        lte: [{ cid: 2898945, mcc: 262, mnc: 2 }],
        wlan: [{ mac: 'F4-55-95-11-2C-C1' }],
      },
    ],
  })

export type LocateSchema = Schema.Schema.Type<typeof LocateSchema>

export const LongitudeSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(-180),
  Schema.isLessThanOrEqualTo(180),
).annotate({
  description: 'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
  jsonSchemaExamples: [23.72265816],
})

export type LongitudeSchema = Schema.Schema.Type<typeof LongitudeSchema>

export const PositionLocateSchema = Schema.Struct({
  accuracy: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      'Uncertainty circle radius in meters (degree of confidence according to the `confidence` parameter).',
    jsonSchemaExamples: [829],
  }),
  alt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
      jsonSchemaExamples: [142],
    }),
  ),
  altAccuracy: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Uncertainty of the altitude estimate in meters (degree of confidence according to the `confidence` parameter). This field superceeds old `altaccuracy`.\n',
      jsonSchemaExamples: [20],
    }),
  ),
  lat: LatitudeSchema,
  lng: LongitudeSchema,
}).annotate({
  description: 'Object containing information on a location where a measurement was taken.',
  jsonSchemaExamples: [
    { accuracy: 829, alt: 142, altAccuracy: 20, lat: 61.4706194, lng: 23.72265816 },
  ],
})

export type PositionLocateSchema = Schema.Schema.Type<typeof PositionLocateSchema>

export const UtranCidNmrSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(268435455),
).annotate({
  description: 'UTRAN Cell Identifier (UC-Id), 28 bits (12 bits RNC and 16 bits Cell ID).',
  jsonSchemaExamples: [14674662],
})

export type UtranCidNmrSchema = Schema.Schema.Type<typeof UtranCidNmrSchema>
