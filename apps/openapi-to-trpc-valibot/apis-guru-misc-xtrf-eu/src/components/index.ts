import * as v from 'valibot'

export const AccessDTOSchema = v.partial(v.object({ change: v.boolean(), delete: v.boolean() }))

export type AccessDTOSchema = v.InferOutput<typeof AccessDTOSchema>

export const AccessTokenDTOSchema = v.partial(v.object({ token: v.string(), url: v.string() }))

export type AccessTokenDTOSchema = v.InferOutput<typeof AccessTokenDTOSchema>

export const AccessTokenRequestDTOSchema = v.partial(v.object({ loginOrEmail: v.string() }))

export type AccessTokenRequestDTOSchema = v.InferOutput<typeof AccessTokenRequestDTOSchema>

export const ActionDTOSchema = v.partial(v.object({ header: v.string(), name: v.string() }))

export type ActionDTOSchema = v.InferOutput<typeof ActionDTOSchema>

export const ActionStartedDTOSchema = v.partial(
  v.object({ actionId: v.string(), resultUrl: v.string(), statusUrl: v.string() }),
)

export type ActionStartedDTOSchema = v.InferOutput<typeof ActionStartedDTOSchema>

export const ActiveSubscriptionDTOSchema = v.partial(
  v.object({
    embed: v.pipe(
      v.string(),
      v.description('additional fields which should be embedded in the event'),
    ),
    event: v.pipe(v.string(), v.description('event to which you want to subscribe')),
    filter: v.pipe(v.string(), v.description("filter expression in the form 'attribute=value'")),
    subscriptionId: v.pipe(v.string(), v.description('subscription identifier')),
    url: v.pipe(v.string(), v.description('url that will be invoked by XTRF on event')),
  }),
)

export type ActiveSubscriptionDTOSchema = v.InferOutput<typeof ActiveSubscriptionDTOSchema>

export const ExternalInfoSchema = v.partial(
  v.object({ steps: v.array(v.record(v.string(), v.string())) }),
)

export type ExternalInfoSchema = v.InferOutput<typeof ExternalInfoSchema>

export const AddJobToProcessDTOSchema = v.partial(
  v.object({
    externalInfo: ExternalInfoSchema,
    externalProjectId: v.string(),
    previousStepNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    stepTypeId: v.string(),
  }),
)

export type AddJobToProcessDTOSchema = v.InferOutput<typeof AddJobToProcessDTOSchema>

export const AddressDTOSchema = v.partial(
  v.object({
    addressLine1: v.pipe(v.string(), v.description('first line of address')),
    addressLine2: v.pipe(v.string(), v.description('second line of address')),
    city: v.pipe(v.string(), v.description('city')),
    countryId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('country'),
    ),
    postalCode: v.pipe(v.string(), v.description('postal code')),
    provinceId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('province'),
    ),
    sameAsBillingAddress: v.pipe(
      v.boolean(),
      v.description('should billing address be used instead of this one'),
    ),
  }),
)

export type AddressDTOSchema = v.InferOutput<typeof AddressDTOSchema>

export const AssignVendorDTOSchema = v.partial(
  v.object({
    recalculateRates: v.boolean(),
    vendorPriceProfileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AssignVendorDTOSchema = v.InferOutput<typeof AssignVendorDTOSchema>

export const BigDecimalDTOSchema = v.partial(v.object({ value: v.number() }))

export type BigDecimalDTOSchema = v.InferOutput<typeof BigDecimalDTOSchema>

export const ContentDispositionSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.string(),
    modificationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    parameters: v.record(v.string(), v.string()),
    readDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.string(),
  }),
)

export type ContentDispositionSchema = v.InferOutput<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = v.object({})

export type MessageBodyWorkersSchema = v.InferOutput<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = v.partial(
  v.object({ parameters: v.record(v.string(), v.string()), value: v.string() }),
)

export type ParameterizedHeaderSchema = v.InferOutput<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        parameters?: { [key: string]: string } | undefined
        subtype?: string | undefined
        type?: string | undefined
        wildcardSubtype?: boolean | undefined
        wildcardType?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
  parent?: v.InferOutput<typeof MultiPartSchema> | undefined
  providers?: { [key: string]: unknown } | undefined
}

export const BodyPartSchema: v.GenericSchema<BodyPartType> = v.partial(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        parameters: v.record(v.string(), v.string()),
        subtype: v.string(),
        type: v.string(),
        wildcardSubtype: v.boolean(),
        wildcardType: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
    parent: v.lazy(() => MultiPartSchema),
    providers: v.object({}),
  }),
)

export type BodyPartSchema = v.InferOutput<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts?: v.InferOutput<typeof BodyPartSchema>[] | undefined
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        parameters?: { [key: string]: string } | undefined
        subtype?: string | undefined
        type?: string | undefined
        wildcardSubtype?: boolean | undefined
        wildcardType?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
  parent?: MultiPartType | undefined
  providers?: { [key: string]: unknown } | undefined
}

export const MultiPartSchema: v.GenericSchema<MultiPartType> = v.partial(
  v.object({
    bodyParts: v.array(v.lazy(() => BodyPartSchema)),
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        parameters: v.record(v.string(), v.string()),
        subtype: v.string(),
        type: v.string(),
        wildcardSubtype: v.boolean(),
        wildcardType: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
    parent: v.lazy(() => MultiPartSchema),
    providers: v.object({}),
  }),
)

export type MultiPartSchema = v.InferOutput<typeof MultiPartSchema>

export const CATToolProjectDTOSchema = v.partial(
  v.object({ projectCreatedInCatToolOrCreationIsQueued: v.boolean() }),
)

export type CATToolProjectDTOSchema = v.InferOutput<typeof CATToolProjectDTOSchema>

export const CalculationUnitDTOSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('should this value be available on the XTRF selection lists'),
    ),
    canBeUsedInCatAnalysis: v.boolean(),
    catQuantityConversionExpression: v.string(),
    default: v.pipe(
      v.boolean(),
      v.description('should this value be set by default in XTRF selection lists'),
    ),
    exchangeRatio: v.number(),
    fileStatsConversionExpression: v.string(),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('internal identifier'),
    ),
    jobTypeIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description("localised name (formatted in the current user's locale)"),
    ),
    preferred: v.pipe(
      v.boolean(),
      v.description(
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
      ),
    ),
    symbol: v.string(),
    timeToQuantityConversionExpression: v.string(),
    type: v.picklist(['TIME', 'VOLUME', 'PERCENT']),
  }),
)

export type CalculationUnitDTOSchema = v.InferOutput<typeof CalculationUnitDTOSchema>

export const CategoriesDTOSchema = v.partial(v.object({ empty: v.boolean() }))

export type CategoriesDTOSchema = v.InferOutput<typeof CategoriesDTOSchema>

export const CategoryDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      supportedClasses: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist([
                'PROJECT',
                'QUOTE',
                'QUOTE_TASK',
                'TASK',
                'PROVIDER',
                'CUSTOMER',
                'CUSTOMER_PERSON',
                'PROVIDER_PERSON',
                'FINANCIAL_REPORT',
                'REMINDER',
                'PROVIDER_INVOICE',
                'CUSTOMER_INVOICE',
                'PROJECT_GROUP',
              ]),
              v.description('set of types for which this category can be selected'),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('set of types for which this category can be selected'),
      ),
    }),
  ),
  v.description(
    'group of things (ie. customers or projects) similar in some way (ie. VIP customers)',
  ),
)

export type CategoryDTOSchema = v.InferOutput<typeof CategoryDTOSchema>

export const ChargeLanguageCombinationDTOSchema = v.partial(
  v.object({
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ChargeLanguageCombinationDTOSchema = v.InferOutput<
  typeof ChargeLanguageCombinationDTOSchema
>

export const ChargeDTOSchema = v.partial(
  v.object({
    calculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignoreMinimumCharge: v.boolean(),
    invoiceId: v.string(),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    languageCombination: ChargeLanguageCombinationDTOSchema,
    languageCombinationIdNumber: v.string(),
    minimumCharge: v.number(),
    rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
    total: v.number(),
    type: v.picklist(['SIMPLE', 'CAT']),
  }),
)

export type ChargeDTOSchema = v.InferOutput<typeof ChargeDTOSchema>

export const ContactsDTOSchema = v.partial(
  v.object({
    additionalIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    primaryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sendBackToId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ContactsDTOSchema = v.InferOutput<typeof ContactsDTOSchema>

export const ResponsiblePersonsDTOSchema = v.partial(
  v.object({
    projectCoordinatorId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    projectManagerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ResponsiblePersonsDTOSchema = v.InferOutput<typeof ResponsiblePersonsDTOSchema>

export const ClassicPeopleDTOSchema = v.pipe(
  v.partial(
    v.object({
      customerContacts: ContactsDTOSchema,
      responsiblePersons: ResponsiblePersonsDTOSchema,
    }),
  ),
  v.description('people'),
)

export type ClassicPeopleDTOSchema = v.InferOutput<typeof ClassicPeopleDTOSchema>

export const TimeDTOSchema = v.partial(
  v.object({
    value: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type TimeDTOSchema = v.InferOutput<typeof TimeDTOSchema>

export const ProjectDatesDTOSchema = v.partial(
  v.object({
    actualDeliveryDate: TimeDTOSchema,
    actualStartDate: TimeDTOSchema,
    deadline: TimeDTOSchema,
    startDate: TimeDTOSchema,
  }),
)

export type ProjectDatesDTOSchema = v.InferOutput<typeof ProjectDatesDTOSchema>

export const TaskFileDTOSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.picklist(['WORKFILE', 'TM', 'DICTIONARY', 'REF', 'LOG_FILE']),
        v.description('file category'),
      ),
      content: v.string(),
      name: v.string(),
      token: v.string(),
      url: v.string(),
    }),
  ),
  v.description('describes files; remember that either url, content or token should be filled'),
)

export type TaskFileDTOSchema = v.InferOutput<typeof TaskFileDTOSchema>

export const InstructionsDTOSchema = v.partial(
  v.object({
    forProvider: v.string(),
    fromCustomer: v.string(),
    internal: v.string(),
    notes: v.string(),
    paymentNoteForCustomer: v.string(),
    paymentNoteForVendor: v.string(),
  }),
)

export type InstructionsDTOSchema = v.InferOutput<typeof InstructionsDTOSchema>

export const ClassicProjectCreateDTOSchema = v.object({
  categoriesIds: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('list of language categories'),
        ),
      ),
      v.description('list of language categories'),
    ),
  ),
  customerId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  dates: v.optional(ProjectDatesDTOSchema),
  inputFiles: v.optional(v.pipe(v.array(TaskFileDTOSchema), v.description('input files'))),
  instructions: v.optional(InstructionsDTOSchema),
  name: v.optional(v.string()),
  people: v.optional(ClassicPeopleDTOSchema),
  serviceId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  sourceLanguageId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  specializationId: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  targetLanguagesIds: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
})

export type ClassicProjectCreateDTOSchema = v.InferOutput<typeof ClassicProjectCreateDTOSchema>

export const JsonNodeSchema = v.object({})

export type JsonNodeSchema = v.InferOutput<typeof JsonNodeSchema>

export const ColumnDTOSchema = v.partial(v.object({ name: v.string(), settings: JsonNodeSchema }))

export type ColumnDTOSchema = v.InferOutput<typeof ColumnDTOSchema>

export const CommonLanguageCombinationDTOSchema = v.pipe(
  v.partial(
    v.object({
      sourceLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      targetLanguageId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('language combination (ie. PL -> EN)'),
)

export type CommonLanguageCombinationDTOSchema = v.InferOutput<
  typeof CommonLanguageCombinationDTOSchema
>

export const CompetenciesDTOSchema = v.partial(
  v.object({ languageCombinations: v.array(CommonLanguageCombinationDTOSchema) }),
)

export type CompetenciesDTOSchema = v.InferOutput<typeof CompetenciesDTOSchema>

export const CustomerContactEmailsDTOSchema = v.pipe(
  v.object({
    additional: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('additional e-mails addresses'))),
        v.description('additional e-mails addresses'),
      ),
    ),
    cc: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('e-mails which will be included in the CC list'))),
        v.description('e-mails which will be included in the CC list'),
      ),
    ),
    primary: v.pipe(v.string(), v.description('primary e-mail')),
  }),
  v.description('emails'),
)

export type CustomerContactEmailsDTOSchema = v.InferOutput<typeof CustomerContactEmailsDTOSchema>

export const ContactDTOSchema = v.partial(
  v.object({
    emails: CustomerContactEmailsDTOSchema,
    fax: v.pipe(v.string(), v.description('fax number')),
    phones: v.pipe(
      v.array(v.pipe(v.string(), v.description("phones' numbers"))),
      v.description("phones' numbers"),
    ),
    sms: v.pipe(
      v.string(),
      v.description('mobile phone for which SMS notifications will be sent (if configured)'),
    ),
    websites: v.pipe(
      v.array(v.pipe(v.string(), v.description('websites'))),
      v.description('websites'),
    ),
  }),
)

export type ContactDTOSchema = v.InferOutput<typeof ContactDTOSchema>

export const CountryDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
    }),
  ),
  v.description('distinct entity in political geography (ie. Poland)'),
)

export type CountryDTOSchema = v.InferOutput<typeof CountryDTOSchema>

export const CurrencyDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      isoCode: v.pipe(
        v.string(),
        v.description('<a href="http://en.wikipedia.org/wiki/ISO_4217">ISO 4217 code</a>'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
    }),
  ),
  v.description('medium of money exchange (ie. euro or dollar)'),
)

export type CurrencyDTOSchema = v.InferOutput<typeof CurrencyDTOSchema>

export const CurrencyHistoryDTOSchema = v.partial(
  v.object({
    dateFrom: TimeDTOSchema,
    exchangeRate: v.string(),
    lastModification: TimeDTOSchema,
    originDetails: v.string(),
    publicationDate: TimeDTOSchema,
  }),
)

export type CurrencyHistoryDTOSchema = v.InferOutput<typeof CurrencyHistoryDTOSchema>

export const CustomFieldDTOSchema = v.partial(
  v.object({
    key: v.string(),
    name: v.string(),
    type: v.picklist([
      'TEXT',
      'DATE',
      'DATE_AND_TIME',
      'NUMBER',
      'CHECKBOX',
      'SELECTION',
      'MULTI_SELECTION',
    ]),
    value: v.object({}),
  }),
)

export type CustomFieldDTOSchema = v.InferOutput<typeof CustomFieldDTOSchema>

export const CustomFieldsDTOSchema = v.partial(
  v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
)

export type CustomFieldsDTOSchema = v.InferOutput<typeof CustomFieldsDTOSchema>

export const CustomerTaxNoDTOSchema = v.partial(
  v.object({
    number: v.pipe(v.string(), v.description('tax number')),
    type: v.pipe(
      v.string(),
      v.description('type (ie. NIP, VAT Reg No, P.IVA) or empty value if unknown'),
    ),
  }),
)

export type CustomerTaxNoDTOSchema = v.InferOutput<typeof CustomerTaxNoDTOSchema>

export const CustomerAccountingDTOSchema = v.partial(
  v.object({ taxNumbers: v.array(CustomerTaxNoDTOSchema) }),
)

export type CustomerAccountingDTOSchema = v.InferOutput<typeof CustomerAccountingDTOSchema>

export const PersonContactEmailsDTOSchema = v.pipe(
  v.object({
    additional: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('additional e-mails addresses'))),
        v.description('additional e-mails addresses'),
      ),
    ),
    primary: v.pipe(v.string(), v.description('primary e-mail')),
  }),
  v.description('emails'),
)

export type PersonContactEmailsDTOSchema = v.InferOutput<typeof PersonContactEmailsDTOSchema>

export const PersonContactDTOSchema = v.partial(
  v.object({
    emails: PersonContactEmailsDTOSchema,
    fax: v.pipe(v.string(), v.description('fax number')),
    phones: v.pipe(
      v.array(v.pipe(v.string(), v.description("phones' numbers"))),
      v.description("phones' numbers"),
    ),
    sms: v.pipe(
      v.string(),
      v.description('mobile phone for which SMS notifications will be sent (if configured)'),
    ),
  }),
)

export type PersonContactDTOSchema = v.InferOutput<typeof PersonContactDTOSchema>

export const CustomerPersonDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      contact: PersonContactDTOSchema,
      customFields: v.partial(
        v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
      ),
      customerId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      firstProjectDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      firstQuoteDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      gender: v.picklist(['FEMALE', 'MALE']),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      lastName: v.string(),
      lastProjectDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      lastQuoteDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      motherTonguesIds: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      numberOfProjects: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      numberOfQuotes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      positionId: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('CustomerPerson'),
)

export type CustomerPersonDTOSchema = v.InferOutput<typeof CustomerPersonDTOSchema>

export const CustomerResponsiblePersonsDTOSchema = v.object({
  accountManagerId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('account manager'),
    ),
  ),
  projectCoordinatorId: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('project coordinator'),
    ),
  ),
  projectManagerId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('project manager'),
  ),
  salesPersonId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('sales person'),
  ),
})

export type CustomerResponsiblePersonsDTOSchema = v.InferOutput<
  typeof CustomerResponsiblePersonsDTOSchema
>

export const CustomerDTOSchema = v.partial(
  v.object({
    accountOnCustomerServer: v.string(),
    accounting: CustomerAccountingDTOSchema,
    billingAddress: AddressDTOSchema,
    branchId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    categoriesIds: v.partial(v.object({ empty: v.boolean() })),
    clientFirstProjectDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    clientFirstQuoteDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    clientLastProjectDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    clientLastQuoteDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    clientNumberOfProjects: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    clientNumberOfQuotes: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    contact: ContactDTOSchema,
    contractNumber: v.string(),
    correspondenceAddress: AddressDTOSchema,
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    fullName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    idNumber: v.string(),
    industriesIds: v.partial(v.object({ empty: v.boolean() })),
    leadSourceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    limitAccessToPeopleResponsible: v.boolean(),
    name: v.string(),
    notes: v.string(),
    persons: v.array(CustomerPersonDTOSchema),
    responsiblePersons: CustomerResponsiblePersonsDTOSchema,
    salesNotes: v.string(),
    status: v.picklist(['ACTIVE', 'INACTIVE', 'POTENTIAL']),
  }),
)

export type CustomerDTOSchema = v.InferOutput<typeof CustomerDTOSchema>

export const CustomerDetailsDTOSchema = v.partial(
  v.object({
    addressLine: v.string(),
    city: v.string(),
    country: v.string(),
    countryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    postalCode: v.string(),
    vatUE: v.string(),
  }),
)

export type CustomerDetailsDTOSchema = v.InferOutput<typeof CustomerDetailsDTOSchema>

export const CustomerInvoiceCreateDTOSchema = v.partial(
  v.object({
    prepaymentsIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    tasksIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    type: v.picklist(['FINAL', 'DRAFT', 'CREDIT_NOTE']),
  }),
)

export type CustomerInvoiceCreateDTOSchema = v.InferOutput<typeof CustomerInvoiceCreateDTOSchema>

export const CustomerInvoiceCreateResultDTOSchema = v.partial(
  v.object({
    invoiceUrl: v.string(),
    invoicesIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type CustomerInvoiceCreateResultDTOSchema = v.InferOutput<
  typeof CustomerInvoiceCreateResultDTOSchema
>

export const CustomerInvoiceDatesDTOSchema = v.partial(
  v.object({
    draftDate: TimeDTOSchema,
    finalDate: TimeDTOSchema,
    invoiceDate: TimeDTOSchema,
    paymentDueDate: TimeDTOSchema,
  }),
)

export type CustomerInvoiceDatesDTOSchema = v.InferOutput<typeof CustomerInvoiceDatesDTOSchema>

export const PaymentTermsDTOSchema = v.partial(
  v.object({ description: v.string(), name: v.string() }),
)

export type PaymentTermsDTOSchema = v.InferOutput<typeof PaymentTermsDTOSchema>

export const TaskFinanceDTOSchema = v.pipe(
  v.partial(
    v.object({
      invoiceable: v.pipe(v.boolean(), v.description('is this task invoiceable or not')),
    }),
  ),
  v.description('finance'),
)

export type TaskFinanceDTOSchema = v.InferOutput<typeof TaskFinanceDTOSchema>

export const TaskJobsDTOSchema = v.partial(
  v.object({
    jobCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    jobIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type TaskJobsDTOSchema = v.InferOutput<typeof TaskJobsDTOSchema>

export const TaskDTOSchema = v.partial(
  v.object({
    clientTaskPONumber: v.pipe(v.string(), v.description('client task PO number')),
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    dates: ProjectDatesDTOSchema,
    finance: TaskFinanceDTOSchema,
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('internal identifier'),
    ),
    idNumber: v.pipe(v.string(), v.description('identifier')),
    instructions: InstructionsDTOSchema,
    jobs: TaskJobsDTOSchema,
    languageCombination: CommonLanguageCombinationDTOSchema,
    name: v.pipe(v.string(), v.description('name')),
    people: ClassicPeopleDTOSchema,
    projectId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("project's internal identifier"),
    ),
    quoteId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("quote's internal identifier"),
    ),
  }),
)

export type TaskDTOSchema = v.InferOutput<typeof TaskDTOSchema>

export const CustomerInvoiceDTOSchema = v.partial(
  v.object({
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customerDetails: CustomerDetailsDTOSchema,
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dates: CustomerInvoiceDatesDTOSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    invoiceNumber: v.string(),
    paymentMethodId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    paymentTerms: PaymentTermsDTOSchema,
    status: v.picklist(['NOT_READY', 'READY', 'SENT']),
    tasks: v.array(TaskDTOSchema),
    tasksValue: v.number(),
    totalGross: v.number(),
    totalInWords: v.string(),
    totalNetto: v.number(),
    type: v.picklist(['FINAL', 'DRAFT', 'CREDIT_NOTE']),
    vatCalculationRule: v.picklist(['SUM_ITEMS', 'BY_NET_TOTAL']),
  }),
)

export type CustomerInvoiceDTOSchema = v.InferOutput<typeof CustomerInvoiceDTOSchema>

export const EventSchema = v.partial(
  v.object({
    raiseTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ writeOnly: true }),
    ),
  }),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventsQueueSchema = v.partial(
  v.object({ all: v.array(EventSchema), empty: v.boolean(), readyToBeDispatched: v.boolean() }),
)

export type EventsQueueSchema = v.InferOutput<typeof EventsQueueSchema>

export const IdentifierSchema = v.partial(
  v.object({
    compoundId: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type IdentifierSchema = v.InferOutput<typeof IdentifierSchema>

export const DictionaryEntitySchema = v.object({
  active: v.optional(v.boolean()),
  andClearEventsQueue: v.optional(EventsQueueSchema),
  auditDisplayName: v.optional(v.string()),
  auditPath: v.optional(v.string()),
  classNameKey: v.optional(v.string()),
  classSimpleName: v.optional(v.string()),
  compoundId: v.optional(v.string()),
  defaultEntity: v.optional(v.boolean()),
  displayName: v.optional(v.string()),
  entityMarkedAsNotSupposedToBePersisted: v.optional(v.boolean()),
  eventsQueueReadyToBeDispatched: v.optional(v.boolean()),
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  identifier: v.optional(IdentifierSchema),
  internalDescription: v.optional(v.string()),
  lastModificationDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: v.string(),
  packedCompoundId: v.optional(v.string()),
  preferedEntity: v.boolean(),
  preferred: v.optional(v.boolean()),
  version: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export type DictionaryEntitySchema = v.InferOutput<typeof DictionaryEntitySchema>

export const DocumentsDTOSchema = v.partial(v.object({ projectConfirmationStatus: v.string() }))

export type DocumentsDTOSchema = v.InferOutput<typeof DocumentsDTOSchema>

export const DownloadDocumentsRequestDTOSchema = v.partial(
  v.object({
    ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type DownloadDocumentsRequestDTOSchema = v.InferOutput<
  typeof DownloadDocumentsRequestDTOSchema
>

export const EntityWithNameDTOSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type EntityWithNameDTOSchema = v.InferOutput<typeof EntityWithNameDTOSchema>

export const ExportRequestDTOSchema = v.partial(
  v.object({
    ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type ExportRequestDTOSchema = v.InferOutput<typeof ExportRequestDTOSchema>

export const LanguageCombinationDtoSchema = v.partial(
  v.object({
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LanguageCombinationDtoSchema = v.InferOutput<typeof LanguageCombinationDtoSchema>

export const ExternalFileDtoSchema = v.partial(
  v.object({
    category: v.string(),
    externalInfo: v.record(v.string(), v.string()),
    filename: v.string(),
    languageCombinationIds: v.array(LanguageCombinationDtoSchema),
    languageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type ExternalFileDtoSchema = v.InferOutput<typeof ExternalFileDtoSchema>

export const FileCategorizationDtoSchema = v.partial(
  v.object({
    category: v.string(),
    fileId: v.string(),
    languageCombinationIds: v.array(LanguageCombinationDtoSchema),
    languageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type FileCategorizationDtoSchema = v.InferOutput<typeof FileCategorizationDtoSchema>

export const FileCategorizationsDtoSchema = v.partial(
  v.object({ files: v.array(FileCategorizationDtoSchema) }),
)

export type FileCategorizationsDtoSchema = v.InferOutput<typeof FileCategorizationsDtoSchema>

export const FileDTOSchema = v.partial(
  v.object({ content: v.string(), name: v.string(), token: v.string(), url: v.string() }),
)

export type FileDTOSchema = v.InferOutput<typeof FileDTOSchema>

export const FileDtoSchema = v.partial(v.object({ fileId: v.string() }))

export type FileDtoSchema = v.InferOutput<typeof FileDtoSchema>

export const FileLinkCategorizationDtoSchema = v.partial(
  v.object({
    category: v.string(),
    externalInfo: v.record(v.string(), v.string()),
    filename: v.string(),
    languageCombinationIds: v.array(LanguageCombinationDtoSchema),
    languageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    toBeGenerated: v.boolean(),
    url: v.string(),
  }),
)

export type FileLinkCategorizationDtoSchema = v.InferOutput<typeof FileLinkCategorizationDtoSchema>

export const FileLinkCategorizationsDtoSchema = v.partial(
  v.object({ fileLinks: v.array(FileLinkCategorizationDtoSchema) }),
)

export type FileLinkCategorizationsDtoSchema = v.InferOutput<
  typeof FileLinkCategorizationsDtoSchema
>

export const FileMetadataDTOSchema = v.partial(
  v.object({
    categoryKey: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastModifiedOn: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FileMetadataDTOSchema = v.InferOutput<typeof FileMetadataDTOSchema>

export const FileShareStatusDtoSchema = v.partial(
  v.object({ fileId: v.string(), message: v.string(), successful: v.boolean() }),
)

export type FileShareStatusDtoSchema = v.InferOutput<typeof FileShareStatusDtoSchema>

export const FileToUploadDtoSchema = v.partial(v.object({ file: v.file() }))

export type FileToUploadDtoSchema = v.InferOutput<typeof FileToUploadDtoSchema>

export const FilesArchiveDtoSchema = v.partial(v.object({ archiveUrl: v.string() }))

export type FilesArchiveDtoSchema = v.InferOutput<typeof FilesArchiveDtoSchema>

export const FilesDtoSchema = v.partial(
  v.object({
    files: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type FilesDtoSchema = v.InferOutput<typeof FilesDtoSchema>

export const FilesShareStatusDtoSchema = v.partial(
  v.object({
    statuses: v.pipe(
      v.array(FileShareStatusDtoSchema),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type FilesShareStatusDtoSchema = v.InferOutput<typeof FilesShareStatusDtoSchema>

export const FilterDTOSchema = v.partial(v.object({ properties: v.array(v.object({})) }))

export type FilterDTOSchema = v.InferOutput<typeof FilterDTOSchema>

export const FilterPropertyDTOSchema = v.partial(
  v.object({
    name: v.string(),
    settings: v.object({}),
    settingsPresent: v.boolean(),
    type: v.string(),
  }),
)

export type FilterPropertyDTOSchema = v.InferOutput<typeof FilterPropertyDTOSchema>

export const FinanceDTOSchema = v.partial(
  v.object({
    ROI: v.number(),
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    margin: v.number(),
    payables: v.array(ChargeDTOSchema),
    profit: v.number(),
    receivables: v.array(ChargeDTOSchema),
    totalAgreed: v.number(),
    totalCost: v.number(),
  }),
)

export type FinanceDTOSchema = v.InferOutput<typeof FinanceDTOSchema>

export const FormDataContentDispositionSchema = v.partial(
  v.object({
    creationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    fileName: v.string(),
    modificationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    parameters: v.record(v.string(), v.string()),
    readDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.string(),
  }),
)

export type FormDataContentDispositionSchema = v.InferOutput<
  typeof FormDataContentDispositionSchema
>

export const FormDataBodyPartSchema = v.partial(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    formDataContentDisposition: FormDataContentDispositionSchema,
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        parameters: v.record(v.string(), v.string()),
        subtype: v.string(),
        type: v.string(),
        wildcardSubtype: v.boolean(),
        wildcardType: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    name: v.string(),
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
    parent: MultiPartSchema,
    providers: v.object({}),
    simple: v.boolean(),
    value: v.string(),
  }),
)

export type FormDataBodyPartSchema = v.InferOutput<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = v.partial(
  v.object({
    bodyParts: v.array(BodyPartSchema),
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    fields: v.record(v.string(), v.array(FormDataBodyPartSchema)),
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        parameters: v.record(v.string(), v.string()),
        subtype: v.string(),
        type: v.string(),
        wildcardSubtype: v.boolean(),
        wildcardType: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
    parent: MultiPartSchema,
    providers: v.object({}),
  }),
)

export type FormDataMultiPartSchema = v.InferOutput<typeof FormDataMultiPartSchema>

export const ParameterSchema = v.partial(v.object({ type: v.string(), value: v.string() }))

export type ParameterSchema = v.InferOutput<typeof ParameterSchema>

export const GetLicenseResultSchema = v.partial(
  v.object({ clientId: v.string(), parameters: v.record(v.string(), ParameterSchema) }),
)

export type GetLicenseResultSchema = v.InferOutput<typeof GetLicenseResultSchema>

export const ImportRequestDTOSchema = v.partial(v.object({ fileToken: v.string() }))

export type ImportRequestDTOSchema = v.InferOutput<typeof ImportRequestDTOSchema>

export const ImportResultDTOSchema = v.partial(
  v.object({
    currentSystemVersion: v.string(),
    importedReportsNames: v.array(v.string()),
    invalidReportsNames: v.array(v.string()),
    targetSystemVersion: v.string(),
  }),
)

export type ImportResultDTOSchema = v.InferOutput<typeof ImportResultDTOSchema>

export const IndustriesDTOSchema = v.partial(v.object({ empty: v.boolean() }))

export type IndustriesDTOSchema = v.InferOutput<typeof IndustriesDTOSchema>

export const IndustryDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description('industry related with translation (ie. biotechnology)'),
)

export type IndustryDTOSchema = v.InferOutput<typeof IndustryDTOSchema>

export const InputFilesDTOSchema = v.partial(
  v.object({
    logFiles: v.array(FileDTOSchema),
    referenceFiles: v.array(FileDTOSchema),
    terminology: v.array(FileDTOSchema),
    tm: v.array(FileDTOSchema),
    workFiles: v.array(FileDTOSchema),
  }),
)

export type InputFilesDTOSchema = v.InferOutput<typeof InputFilesDTOSchema>

export const InvitationStatisticsDTOSchema = v.partial(
  v.object({
    alreadyRegisteredPersonsCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    invitedPersonsCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    providersWithAlreadyRegisteredPersonCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    providersWithInvitedPersonCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    providersWithoutPersonCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type InvitationStatisticsDTOSchema = v.InferOutput<typeof InvitationStatisticsDTOSchema>

export const JobCommunicationDtoSchema = v.partial(
  v.object({
    instructionsForAllJobs: v.string(),
    instructionsForJob: v.string(),
    noteFromVendor: v.string(),
  }),
)

export type JobCommunicationDtoSchema = v.InferOutput<typeof JobCommunicationDtoSchema>

export const JobFilesDTOSchema = v.partial(
  v.object({ inputFiles: v.array(FileDTOSchema), outputFiles: v.array(FileDTOSchema) }),
)

export type JobFilesDTOSchema = v.InferOutput<typeof JobFilesDTOSchema>

export const JobDTOSchema = v.partial(
  v.object({
    files: JobFilesDTOSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    idNumber: v.string(),
    name: v.string(),
  }),
)

export type JobDTOSchema = v.InferOutput<typeof JobDTOSchema>

export const JobDatesDtoSchema = v.partial(
  v.object({
    actualEndDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    actualStartDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    deadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    startDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobDatesDtoSchema = v.InferOutput<typeof JobDatesDtoSchema>

export const JobDocumentsDtoSchema = v.partial(v.object({ purchaseOrderStatus: v.string() }))

export type JobDocumentsDtoSchema = v.InferOutput<typeof JobDocumentsDtoSchema>

export const JobFilesDtoSchema = v.partial(
  v.object({
    deliveredInJobFiles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    sharedReferenceFiles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    sharedWorkFiles: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type JobFilesDtoSchema = v.InferOutput<typeof JobFilesDtoSchema>

export const JobLanguageCombinationDtoSchema = v.partial(
  v.object({
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobLanguageCombinationDtoSchema = v.InferOutput<typeof JobLanguageCombinationDtoSchema>

export const StepTypeSemanticsDtoSchema = v.partial(
  v.object({ canVerifyFiles: v.boolean(), isScripted: v.boolean() }),
)

export type StepTypeSemanticsDtoSchema = v.InferOutput<typeof StepTypeSemanticsDtoSchema>

export const StepTypeDtoSchema = v.partial(
  v.object({
    id: v.string(),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    semantics: StepTypeSemanticsDtoSchema,
  }),
)

export type StepTypeDtoSchema = v.InferOutput<typeof StepTypeDtoSchema>

export const JobDtoSchema = v.partial(
  v.object({
    communication: JobCommunicationDtoSchema,
    dates: JobDatesDtoSchema,
    documents: JobDocumentsDtoSchema,
    files: JobFilesDtoSchema,
    id: v.string(),
    idNumber: v.string(),
    languages: v.array(JobLanguageCombinationDtoSchema),
    name: v.string(),
    status: v.string(),
    stepNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    stepType: StepTypeDtoSchema,
    vendorId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    vendorPriceProfileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobDtoSchema = v.InferOutput<typeof JobDtoSchema>

export const JobStatusDTOSchema = v.partial(
  v.object({ externalId: v.string(), status: v.string() }),
)

export type JobStatusDTOSchema = v.InferOutput<typeof JobStatusDTOSchema>

export const JobTypeDTOSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('should this value be available on the XTRF selection lists'),
    ),
    calculationUnitIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    default: v.pipe(
      v.boolean(),
      v.description('should this value be set by default in XTRF selection lists'),
    ),
    filesNeeded: v.boolean(),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('internal identifier'),
    ),
    name: v.pipe(
      v.string(),
      v.description("localised name (formatted in the current user's locale)"),
    ),
    preferred: v.pipe(
      v.boolean(),
      v.description(
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
      ),
    ),
    providedByClient: v.boolean(),
    relationToLanguage: v.picklist([
      'LANGUAGE_COMBINATION_RELATED',
      'SOURCE_LANGUAGE_RELATED_ONLY',
      'TARGET_LANGUAGE_RELATED_ONLY',
      'LANGUAGE_INDEPENDENT',
    ]),
    vendorProductivity: v.number(),
    vendorProductivityCalculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type JobTypeDTOSchema = v.InferOutput<typeof JobTypeDTOSchema>

export const LanguageCombinationDTOSchema = v.partial(
  v.object({
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LanguageCombinationDTOSchema = v.InferOutput<typeof LanguageCombinationDTOSchema>

export const LanguageDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      iso6391: v.pipe(
        v.string(),
        v.description(
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-1_codes">ISO 639-1 code</a>',
        ),
      ),
      iso6392: v.pipe(
        v.string(),
        v.description(
          '<a href="http://en.wikipedia.org/wiki/List_of_ISO_639-2_codes">ISO 639-2 code</a>',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
      symbol: v.pipe(v.string(), v.description('specific symbol or abbreviation')),
    }),
  ),
  v.description('language (ie. Polish)'),
)

export type LanguageDTOSchema = v.InferOutput<typeof LanguageDTOSchema>

export const LanguageRelationDtoSchema = v.partial(
  v.object({
    languageCombinations: v.array(LanguageCombinationDtoSchema),
    languages: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type LanguageRelationDtoSchema = v.InferOutput<typeof LanguageRelationDtoSchema>

export const LanguageSpecializationDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description('language specialization (ie. railways)'),
)

export type LanguageSpecializationDTOSchema = v.InferOutput<typeof LanguageSpecializationDTOSchema>

export const LastModificationDTOSchema = v.partial(
  v.object({ date: v.string(), modifier: v.string() }),
)

export type LastModificationDTOSchema = v.InferOutput<typeof LastModificationDTOSchema>

export const LeadSourceDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      availableForCustomer: v.pipe(v.boolean(), v.description('should be available for customer')),
      availableForProvider: v.pipe(v.boolean(), v.description('should be available for provider')),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description('origin of a customer (ie. recomendation from another customer)'),
)

export type LeadSourceDTOSchema = v.InferOutput<typeof LeadSourceDTOSchema>

export const LocalSettingsDTOSchema = v.partial(
  v.object({
    maxLinesInRow: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maxRows: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type LocalSettingsDTOSchema = v.InferOutput<typeof LocalSettingsDTOSchema>

export const LongDTOSchema = v.partial(
  v.object({
    value: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type LongDTOSchema = v.InferOutput<typeof LongDTOSchema>

export const MacroRequestDTOSchema = v.partial(
  v.object({
    async: v.pipe(
      v.boolean(),
      v.description(
        'indicates whether the macro should be executed asynchronously or synchronously (default: false)',
      ),
    ),
    ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
          ),
        ),
      ),
      v.description(
        'list of internal identifiers of elements to be processed by the macro, can be empty for certain macros',
      ),
    ),
    params: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.object({}),
          v.description(
            'map of custom key-value pairs that can optionally parametrize the macro execution',
          ),
        ),
      ),
      v.description(
        'map of custom key-value pairs that can optionally parametrize the macro execution',
      ),
    ),
  }),
)

export type MacroRequestDTOSchema = v.InferOutput<typeof MacroRequestDTOSchema>

export const PersonDepartmentDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description("person's department (ie. human resources)"),
)

export type PersonDepartmentDTOSchema = v.InferOutput<typeof PersonDepartmentDTOSchema>

export const PersonPositionDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description("person's position (ie. proofreader)"),
)

export type PersonPositionDTOSchema = v.InferOutput<typeof PersonPositionDTOSchema>

export const ProvinceDTOSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('should this value be available on the XTRF selection lists'),
      ),
      countryId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("country's identifier"),
      ),
      default: v.pipe(
        v.boolean(),
        v.description('should this value be set by default in XTRF selection lists'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('internal identifier'),
      ),
      name: v.pipe(
        v.string(),
        v.description("localised name (formatted in the current user's locale)"),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description(
          'should this value be available on the top of XTRF selection lists, in the Preferred section',
        ),
      ),
    }),
  ),
  v.description('territorial unit within a country (ie. Nebraska)'),
)

export type ProvinceDTOSchema = v.InferOutput<typeof ProvinceDTOSchema>

export const ManyValuesPerTypeDTOSchema = v.partial(
  v.object({
    calculationUnit: v.array(CalculationUnitDTOSchema),
    category: v.array(CategoryDTOSchema),
    country: v.array(CountryDTOSchema),
    currency: v.array(CurrencyDTOSchema),
    industry: v.array(IndustryDTOSchema),
    jobType: v.array(JobTypeDTOSchema),
    language: v.array(LanguageDTOSchema),
    leadSource: v.array(LeadSourceDTOSchema),
    personDepartment: v.array(PersonDepartmentDTOSchema),
    personPosition: v.array(PersonPositionDTOSchema),
    province: v.array(ProvinceDTOSchema),
    specialization: v.array(LanguageSpecializationDTOSchema),
  }),
)

export type ManyValuesPerTypeDTOSchema = v.InferOutput<typeof ManyValuesPerTypeDTOSchema>

export const OrderDTOSchema = v.partial(v.object({ column: v.string(), type: v.string() }))

export type OrderDTOSchema = v.InferOutput<typeof OrderDTOSchema>

export const PayableCreateDTOSchema = v.partial(
  v.object({
    calculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    catLogFile: FileDTOSchema,
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignoreMinimumCharge: v.boolean(),
    invoiceId: v.string(),
    jobId: v.object({}),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    languageCombination: ChargeLanguageCombinationDTOSchema,
    languageCombinationIdNumber: v.string(),
    minimumCharge: v.number(),
    quantity: v.number(),
    rate: v.number(),
    rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
    total: v.number(),
    type: v.picklist(['SIMPLE', 'CAT']),
  }),
)

export type PayableCreateDTOSchema = v.InferOutput<typeof PayableCreateDTOSchema>

export const PayableDTOSchema = v.partial(
  v.object({
    calculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignoreMinimumCharge: v.boolean(),
    invoiceId: v.string(),
    jobId: v.object({}),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    languageCombination: ChargeLanguageCombinationDTOSchema,
    languageCombinationIdNumber: v.string(),
    minimumCharge: v.number(),
    quantity: v.number(),
    rate: v.number(),
    rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
    total: v.number(),
    type: v.picklist(['SIMPLE', 'CAT']),
  }),
)

export type PayableDTOSchema = v.InferOutput<typeof PayableDTOSchema>

export const PaymentDTOSchema = v.partial(
  v.object({
    amount: v.number(),
    notes: v.string(),
    paymentDate: TimeDTOSchema,
    paymentMethodId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PaymentDTOSchema = v.InferOutput<typeof PaymentDTOSchema>

export const PeopleDTOSchema = v.partial(
  v.object({
    projectManagerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PeopleDTOSchema = v.InferOutput<typeof PeopleDTOSchema>

export const PermissionsDTOSchema = v.partial(
  v.object({
    sharedGroups: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type PermissionsDTOSchema = v.InferOutput<typeof PermissionsDTOSchema>

export const PreferredRequestDTOSchema = v.partial(v.object({ preferred: v.boolean() }))

export type PreferredRequestDTOSchema = v.InferOutput<typeof PreferredRequestDTOSchema>

export const ProjectCreateDTOSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    externalId: v.string(),
    name: v.string(),
    serviceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProjectCreateDTOSchema = v.InferOutput<typeof ProjectCreateDTOSchema>

export const ProjectDTOv1Schema = v.partial(
  v.object({
    categoriesIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    contactPersonId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    contacts: ContactsDTOSchema,
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dates: ProjectDatesDTOSchema,
    finance: FinanceDTOSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    idNumber: v.string(),
    instructions: InstructionsDTOSchema,
    isClassicProject: v.boolean(),
    name: v.string(),
    projectId: v.string(),
    projectManagerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.picklist(['REQUESTED_PROJECT', 'OPENED', 'CLOSED', 'CANCELLED', 'CLAIM']),
    tasks: v.array(TaskDTOSchema),
  }),
)

export type ProjectDTOv1Schema = v.InferOutput<typeof ProjectDTOv1Schema>

export const ProjectLanguagesDTOSchema = v.partial(
  v.object({
    languageCombinations: v.array(LanguageCombinationDTOSchema),
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    targetLanguageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type ProjectLanguagesDTOSchema = v.InferOutput<typeof ProjectLanguagesDTOSchema>

export const VolumeDTOSchema = v.partial(
  v.object({
    unitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    value: v.number(),
  }),
)

export type VolumeDTOSchema = v.InferOutput<typeof VolumeDTOSchema>

export const ProjectDTOv2Schema = v.partial(
  v.object({
    budgetCode: v.string(),
    categoryIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    clientDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    clientId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    clientNotes: v.string(),
    clientReferenceNumber: v.string(),
    documents: DocumentsDTOSchema,
    id: v.string(),
    instructionsForAllJobs: v.string(),
    internalNotes: v.string(),
    isClassicProject: v.boolean(),
    languages: ProjectLanguagesDTOSchema,
    name: v.string(),
    orderedOn: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    origin: v.string(),
    people: PeopleDTOSchema,
    projectId: v.string(),
    projectIdNumber: v.string(),
    quoteIdNumber: v.string(),
    serviceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
    volume: VolumeDTOSchema,
  }),
)

export type ProjectDTOv2Schema = v.InferOutput<typeof ProjectDTOv2Schema>

export const ProjectFileAddedByDtoSchema = v.partial(
  v.object({
    userType: v.string(),
    vendorId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProjectFileAddedByDtoSchema = v.InferOutput<typeof ProjectFileAddedByDtoSchema>

export const RemoteCATToolReferencesDtoSchema = v.partial(
  v.object({ catResourceId: v.string(), catToolDocumentId: v.string(), editorUrl: v.string() }),
)

export type RemoteCATToolReferencesDtoSchema = v.InferOutput<
  typeof RemoteCATToolReferencesDtoSchema
>

export const ProjectFileDtoSchema = v.partial(
  v.object({
    addedBy: ProjectFileAddedByDtoSchema,
    addedInJob: v.string(),
    addedInLastStep: v.boolean(),
    addedInStep: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    categoryKey: v.string(),
    id: v.string(),
    isAccepted: v.boolean(),
    isLink: v.boolean(),
    isRemote: v.boolean(),
    languageRelation: LanguageRelationDtoSchema,
    lastModifiedOn: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    remoteCATToolReferences: RemoteCATToolReferencesDtoSchema,
    sharedWithJobs: v.pipe(
      v.array(v.string()),
      v.check((input) => new Set(input).size === input.length),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
)

export type ProjectFileDtoSchema = v.InferOutput<typeof ProjectFileDtoSchema>

export const ProjectStatusDTOSchema = v.partial(v.object({ status: v.string() }))

export type ProjectStatusDTOSchema = v.InferOutput<typeof ProjectStatusDTOSchema>

export const ProviderPersonDTOSchema = v.partial(
  v.object({
    active: v.boolean(),
    contact: PersonContactDTOSchema,
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    gender: v.picklist(['FEMALE', 'MALE']),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastName: v.string(),
    motherTonguesIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    name: v.string(),
    positionId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    providerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ProviderPersonDTOSchema = v.InferOutput<typeof ProviderPersonDTOSchema>

export const ProviderDTOSchema = v.partial(
  v.object({
    billingAddress: AddressDTOSchema,
    branchId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    competencies: CompetenciesDTOSchema,
    contact: ContactDTOSchema,
    correspondenceAddress: AddressDTOSchema,
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    fullName: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    idNumber: v.string(),
    leadSourceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    notes: v.string(),
    persons: v.array(ProviderPersonDTOSchema),
    status: v.picklist([
      'ACTIVE',
      'INACTIVE',
      'WAITING_FOR_APPROVAL',
      'REJECTED',
      'TOO_EXPENSIVE',
      'INCOMPLETE_DATA',
      'POTENTIAL',
      'NOT_CONFIRMED',
    ]),
  }),
)

export type ProviderDTOSchema = v.InferOutput<typeof ProviderDTOSchema>

export const ProviderInvoiceCreateDTOSchema = v.partial(
  v.object({
    jobsIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type ProviderInvoiceCreateDTOSchema = v.InferOutput<typeof ProviderInvoiceCreateDTOSchema>

export const ProviderInvoiceCreateResultDTOSchema = v.partial(
  v.object({
    invoiceUrl: v.string(),
    invoicesIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type ProviderInvoiceCreateResultDTOSchema = v.InferOutput<
  typeof ProviderInvoiceCreateResultDTOSchema
>

export const ProviderInvoiceDatesDTOSchema = v.partial(
  v.object({
    draftDate: TimeDTOSchema,
    finalDate: TimeDTOSchema,
    invoiceUploadedDate: TimeDTOSchema,
    paymentDueDate: TimeDTOSchema,
  }),
)

export type ProviderInvoiceDatesDTOSchema = v.InferOutput<typeof ProviderInvoiceDatesDTOSchema>

export const ProviderInvoiceDTOSchema = v.partial(
  v.object({
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dates: ProviderInvoiceDatesDTOSchema,
    draftNumber: v.string(),
    finalNumber: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    internalNumber: v.string(),
    jobsNetValue: v.number(),
    notesFromProvider: v.string(),
    paymentStatus: v.picklist(['NOT_PAID', 'FULLY_PAID', 'IRRECOVERABLE', 'PARTIALLY_PAID']),
    providerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.picklist(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
    totalGross: v.number(),
    totalGrossInWords: v.string(),
    totalNetto: v.number(),
  }),
)

export type ProviderInvoiceDTOSchema = v.InferOutput<typeof ProviderInvoiceDTOSchema>

export const QuoteCreateDTOSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    opportunityOfferId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    serviceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type QuoteCreateDTOSchema = v.InferOutput<typeof QuoteCreateDTOSchema>

export const QuoteDatesDTOSchema = v.partial(
  v.object({
    createdOn: TimeDTOSchema,
    deadline: TimeDTOSchema,
    offerExpiry: TimeDTOSchema,
    startDate: TimeDTOSchema,
  }),
)

export type QuoteDatesDTOSchema = v.InferOutput<typeof QuoteDatesDTOSchema>

export const QuoteDTOv1Schema = v.partial(
  v.object({
    automaticallyAcceptSentQuote: v.boolean(),
    categoriesIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    contactPersonId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    customerId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    dates: QuoteDatesDTOSchema,
    finance: FinanceDTOSchema,
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    idNumber: v.string(),
    instructions: InstructionsDTOSchema,
    isClassicQuote: v.boolean(),
    name: v.string(),
    quoteId: v.string(),
    salesPersonId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
    tasks: v.array(TaskDTOSchema),
  }),
)

export type QuoteDTOv1Schema = v.InferOutput<typeof QuoteDTOv1Schema>

export const QuoteDTOv2Schema = v.partial(
  v.object({
    budgetCode: v.string(),
    businessDays: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    categoryIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    clientDeadline: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    clientId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    clientNotes: v.string(),
    clientReferenceNumber: v.string(),
    createdOn: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    documents: DocumentsDTOSchema,
    expectedDeliveryDate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
    instructionsForAllJobs: v.string(),
    internalNotes: v.string(),
    isClassicQuote: v.boolean(),
    languages: ProjectLanguagesDTOSchema,
    name: v.string(),
    origin: v.string(),
    people: PeopleDTOSchema,
    quoteExpiry: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quoteId: v.string(),
    quoteIdNumber: v.string(),
    serviceId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.string(),
    volume: VolumeDTOSchema,
  }),
)

export type QuoteDTOv2Schema = v.InferOutput<typeof QuoteDTOv2Schema>

export const ReceivableCreateDTOSchema = v.partial(
  v.object({
    calculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    catLogFile: FileDTOSchema,
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignoreMinimumCharge: v.boolean(),
    invoiceId: v.string(),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    languageCombination: ChargeLanguageCombinationDTOSchema,
    languageCombinationIdNumber: v.string(),
    minimumCharge: v.number(),
    quantity: v.number(),
    rate: v.number(),
    rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
    taskId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.number(),
    type: v.picklist(['SIMPLE', 'CAT']),
  }),
)

export type ReceivableCreateDTOSchema = v.InferOutput<typeof ReceivableCreateDTOSchema>

export const ReceivableDTOSchema = v.partial(
  v.object({
    calculationUnitId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    currencyId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    description: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ignoreMinimumCharge: v.boolean(),
    invoiceId: v.string(),
    jobTypeId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    languageCombination: ChargeLanguageCombinationDTOSchema,
    languageCombinationIdNumber: v.string(),
    minimumCharge: v.number(),
    quantity: v.number(),
    rate: v.number(),
    rateOrigin: v.picklist(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
    taskId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total: v.number(),
    type: v.picklist(['SIMPLE', 'CAT']),
  }),
)

export type ReceivableDTOSchema = v.InferOutput<typeof ReceivableDTOSchema>

export const ReportResultDTOSchema = v.partial(v.object({ url: v.string() }))

export type ReportResultDTOSchema = v.InferOutput<typeof ReportResultDTOSchema>

export const SendRemindersRequestDTOSchema = v.partial(
  v.object({
    ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type SendRemindersRequestDTOSchema = v.InferOutput<typeof SendRemindersRequestDTOSchema>

export const SendRemindersResponseDTOSchema = v.partial(
  v.object({
    numberOfSentEmails: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type SendRemindersResponseDTOSchema = v.InferOutput<typeof SendRemindersResponseDTOSchema>

export const ServiceDTOSchema = v.partial(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('should this value be available on the XTRF selection lists'),
    ),
    default: v.pipe(
      v.boolean(),
      v.description('should this value be set by default in XTRF selection lists'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('internal identifier'),
    ),
    name: v.pipe(
      v.string(),
      v.description("localised name (formatted in the current user's locale)"),
    ),
    preferred: v.pipe(
      v.boolean(),
      v.description(
        'should this value be available on the top of XTRF selection lists, in the Preferred section',
      ),
    ),
  }),
)

export type ServiceDTOSchema = v.InferOutput<typeof ServiceDTOSchema>

export const SettingsDTOSchema = v.partial(
  v.object({ local: LocalSettingsDTOSchema, name: v.string() }),
)

export type SettingsDTOSchema = v.InferOutput<typeof SettingsDTOSchema>

export const SmartContactsDTOSchema = v.partial(
  v.object({
    additionalIds: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.check((input) => new Set(input).size === input.length),
    ),
    primaryId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SmartContactsDTOSchema = v.InferOutput<typeof SmartContactsDTOSchema>

export const SmartCustomFieldDTOSchema = v.partial(v.object({ value: v.object({}) }))

export type SmartCustomFieldDTOSchema = v.InferOutput<typeof SmartCustomFieldDTOSchema>

export const SourceLanguageDTOSchema = v.partial(
  v.object({
    sourceLanguageId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SourceLanguageDTOSchema = v.InferOutput<typeof SourceLanguageDTOSchema>

export const SpecializationDTOSchema = v.partial(
  v.object({
    specializationId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SpecializationDTOSchema = v.InferOutput<typeof SpecializationDTOSchema>

export const StatusRequestDTOSchema = v.partial(
  v.object({
    status: v.picklist(['POSTPONED', 'TO_BE_SENT', 'SENT', 'CONFIRMED', 'BILL_CREATED']),
  }),
)

export type StatusRequestDTOSchema = v.InferOutput<typeof StatusRequestDTOSchema>

export const StringDTOSchema = v.partial(v.object({ value: v.string() }))

export type StringDTOSchema = v.InferOutput<typeof StringDTOSchema>

export const SubscriptionDTOSchema = v.partial(
  v.object({
    embed: v.pipe(
      v.string(),
      v.description('additional fields which should be embedded in the event'),
    ),
    event: v.pipe(v.string(), v.description('event to which you want to subscribe')),
    filter: v.pipe(v.string(), v.description("filter expression in the form 'attribute=value'")),
    url: v.pipe(v.string(), v.description('url that will be invoked by XTRF on event')),
  }),
)

export type SubscriptionDTOSchema = v.InferOutput<typeof SubscriptionDTOSchema>

export const TargetLanguagesDTOSchema = v.partial(
  v.object({
    targetLanguageIds: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
)

export type TargetLanguagesDTOSchema = v.InferOutput<typeof TargetLanguagesDTOSchema>

export const TaskCreateDTOSchema = v.partial(
  v.object({
    clientTaskPONumber: v.pipe(v.string(), v.description('client task PO number')),
    dates: ProjectDatesDTOSchema,
    files: v.pipe(v.array(TaskFileDTOSchema), v.description('files')),
    instructions: InstructionsDTOSchema,
    languageCombination: CommonLanguageCombinationDTOSchema,
    name: v.pipe(v.string(), v.description('name')),
    people: ClassicPeopleDTOSchema,
    specializationId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('specialization'),
    ),
    workflowId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('workflow'),
    ),
  }),
)

export type TaskCreateDTOSchema = v.InferOutput<typeof TaskCreateDTOSchema>

export const TaskFilesDTOSchema = v.partial(
  v.object({
    bundles: v.record(v.string(), v.array(FileDTOSchema)),
    inputFiles: InputFilesDTOSchema,
    jobs: v.array(JobDTOSchema),
    outputFiles: v.array(FileDTOSchema),
  }),
)

export type TaskFilesDTOSchema = v.InferOutput<typeof TaskFilesDTOSchema>

export const TaskProgressDTOSchema = v.partial(v.object({ phase: v.string(), status: v.string() }))

export type TaskProgressDTOSchema = v.InferOutput<typeof TaskProgressDTOSchema>

export const TimeZoneDTOSchema = v.partial(
  v.object({
    displayName: v.string(),
    id: v.string(),
    offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TimeZoneDTOSchema = v.InferOutput<typeof TimeZoneDTOSchema>

export const UrlResultDTOSchema = v.partial(v.object({ url: v.string() }))

export type UrlResultDTOSchema = v.InferOutput<typeof UrlResultDTOSchema>

export const UserDTOSchema = v.partial(
  v.object({
    customFields: v.partial(
      v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() }),
    ),
    email: v.string(),
    firstName: v.string(),
    gender: v.string(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastName: v.string(),
    login: v.string(),
    mobilePhone: v.string(),
    phone: v.string(),
    positionName: v.string(),
    timeZoneId: v.string(),
    userGroupName: v.string(),
  }),
)

export type UserDTOSchema = v.InferOutput<typeof UserDTOSchema>

export const VendorPriceProfileDTOSchema = v.partial(
  v.object({
    vendorPriceProfileId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type VendorPriceProfileDTOSchema = v.InferOutput<typeof VendorPriceProfileDTOSchema>

export const ViewBriefDTOSchema = v.partial(
  v.object({
    access: AccessDTOSchema,
    current: v.boolean(),
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastModification: LastModificationDTOSchema,
    mine: v.boolean(),
    name: v.string(),
    owner: v.string(),
  }),
)

export type ViewBriefDTOSchema = v.InferOutput<typeof ViewBriefDTOSchema>

export const ViewDTOSchema = v.partial(
  v.object({
    columns: v.array(ColumnDTOSchema),
    order: OrderDTOSchema,
    permissions: PermissionsDTOSchema,
    settings: SettingsDTOSchema,
  }),
)

export type ViewDTOSchema = v.InferOutput<typeof ViewDTOSchema>

export const ViewDetailsDTOSchema = v.partial(
  v.object({
    access: AccessDTOSchema,
    actions: v.array(ActionDTOSchema),
    filter: FilterDTOSchema,
    view: ViewDTOSchema,
    viewId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ViewDetailsDTOSchema = v.InferOutput<typeof ViewDetailsDTOSchema>

export const ViewWithIdDTOSchema = v.partial(
  v.object({
    columns: v.array(ColumnDTOSchema),
    order: OrderDTOSchema,
    permissions: PermissionsDTOSchema,
    settings: SettingsDTOSchema,
    viewId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ViewWithIdDTOSchema = v.InferOutput<typeof ViewWithIdDTOSchema>

export const ViewsBriefDTOSchema = v.partial(
  v.object({ access: AccessDTOSchema, list: v.array(ViewBriefDTOSchema) }),
)

export type ViewsBriefDTOSchema = v.InferOutput<typeof ViewsBriefDTOSchema>
