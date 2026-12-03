import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
  user_status: v.object({
    enabled: v.boolean(),
    restore: v.boolean(),
    supports_emoji: v.boolean(),
    supports_busy: v.boolean(),
  }),
})

export type CapabilitiesSchema = v.InferOutput<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = v.picklist(['day', 'week'])

export type ClearAtTimeTypeSchema = v.InferOutput<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = v.object({
  type: v.picklist(['period', 'end-of']),
  time: v.union([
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
    ClearAtTimeTypeSchema,
  ]),
})

export type ClearAtSchema = v.InferOutput<typeof ClearAtSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMetaSchema = v.InferOutput<typeof OCSMetaSchema>

export const PredefinedSchema = v.object({
  id: v.string(),
  icon: v.string(),
  message: v.string(),
  clearAt: v.nullable(ClearAtSchema),
})

export type PredefinedSchema = v.InferOutput<typeof PredefinedSchema>

export const TypeSchema = v.picklist(['online', 'away', 'dnd', 'busy', 'offline', 'invisible'])

export type TypeSchema = v.InferOutput<typeof TypeSchema>

export const PublicSchema = v.object({
  userId: v.string(),
  message: v.nullable(v.string()),
  icon: v.nullable(v.string()),
  clearAt: v.nullable(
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
  status: TypeSchema,
})

export type PublicSchema = v.InferOutput<typeof PublicSchema>

export const PrivateSchema = v.intersect([
  PublicSchema,
  v.object({
    messageId: v.nullable(v.string()),
    messageIsPredefined: v.boolean(),
    statusIsUserDefined: v.boolean(),
  }),
])

export type PrivateSchema = v.InferOutput<typeof PrivateSchema>
