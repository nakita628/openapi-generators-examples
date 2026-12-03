import * as z from 'zod'

export const SourceTypeSchema = z.object({ class: z.string().min(1) })

export type SourceTypeSchema = z.infer<typeof SourceTypeSchema>

export const PermissionPresetSchema = z.object({
  class: z.string().min(1),
  display_name: z.string().min(1),
  hint: z.string().min(1).nullable(),
})

export type PermissionPresetSchema = z.infer<typeof PermissionPresetSchema>

export const CapabilitiesSchema = z.object({
  sharing: z
    .object({
      api_versions: z.array(z.literal('v1')),
      source_types: z.array(SourceTypeSchema),
      permission_presets: z.array(PermissionPresetSchema),
    })
    .exactOptional(),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>

export const IconSVGSchema = z.object({
  svg: z
    .string()
    .min(1)
    .meta({ description: 'An SVG using the currentColor value for dynamic theming.' }),
})

export type IconSVGSchema = z.infer<typeof IconSVGSchema>

export const IconURLSchema = z.object({
  light: z
    .string()
    .min(1)
    .meta({ description: 'An absolute URL to an image suitable for light theme.' }),
  dark: z
    .string()
    .min(1)
    .meta({ description: 'An absolute URL to an image suitable for dark theme.' }),
})

export type IconURLSchema = z.infer<typeof IconURLSchema>

export const IconSchema = z.union([IconSVGSchema, IconURLSchema])

export type IconSchema = z.infer<typeof IconSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const PermissionSchema = z.object({
  class: z.string().min(1),
  source_class: z.string().min(1).nullable(),
  display_name: z.string().min(1),
  hint: z.string().min(1).nullable(),
  priority: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(100n)),
  presets: z.array(z.string().min(1)),
  enabled: z.boolean(),
})

export type PermissionSchema = z.infer<typeof PermissionSchema>

export const PropertySchema = z.object({
  class: z.string().min(1),
  display_name: z.string().min(1),
  hint: z.string().min(1).nullable(),
  priority: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(100n)),
  required: z.boolean(),
  advanced: z.boolean(),
  value: z.string().nullable(),
})

export type PropertySchema = z.infer<typeof PropertySchema>

export const PropertyBooleanSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('boolean') }),
)

export type PropertyBooleanSchema = z.infer<typeof PropertyBooleanSchema>

export const PropertyDateSchema = z.intersection(
  PropertySchema,
  z.object({
    type: z.literal('date'),
    min_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
    max_date: z.string().min(1).nullable().meta({ description: 'ISO 8601' }),
  }),
)

export type PropertyDateSchema = z.infer<typeof PropertyDateSchema>

export const PropertyEnumSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('enum'), valid_values: z.array(z.string()).min(1) }),
)

export type PropertyEnumSchema = z.infer<typeof PropertyEnumSchema>

export const PropertyPasswordSchema = z.intersection(
  PropertySchema,
  z.object({ type: z.literal('password') }),
)

export type PropertyPasswordSchema = z.infer<typeof PropertyPasswordSchema>

export const PropertyStringSchema = z.intersection(
  PropertySchema,
  z.object({
    type: z.literal('string'),
    min_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .nullable(),
    max_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n))
      .nullable(),
  }),
)

export type PropertyStringSchema = z.infer<typeof PropertyStringSchema>

export const UserSchema = z.object({
  user_id: z.string().min(1),
  instance: z.string().min(1).nullable(),
  display_name: z.string().min(1),
  icon: IconSchema,
})

export type UserSchema = z.infer<typeof UserSchema>

export const RecipientSchema = z.object({
  class: z.string().min(1),
  value: z.string().min(1),
  instance: z.string().min(1).nullable(),
  display_name: z.string().min(1),
  icon: IconSchema.nullable(),
  secret: z.object({
    updatable: z.boolean(),
    value: z.string().min(1).exactOptional(),
    url: z.string().min(1).exactOptional(),
  }),
  initiator: UserSchema.nullable(),
  permissions: z.array(PermissionSchema),
})

export type RecipientSchema = z.infer<typeof RecipientSchema>

export const StateSchema = z.enum(['active', 'draft', 'deleted'])

export type StateSchema = z.infer<typeof StateSchema>

export const UserStatusSchema = z.enum(['pending', 'accepted', 'rejected'])

export type UserStatusSchema = z.infer<typeof UserStatusSchema>

export const SourceSchema = z.object({
  class: z.string().min(1),
  value: z.string().min(1),
  display_name: z.string().min(1),
  icon: IconSchema.nullable(),
})

export type SourceSchema = z.infer<typeof SourceSchema>

export const ShareSchema = z.object({
  id: z.string().min(1),
  owner: UserSchema,
  last_updated: z.string().meta({ description: 'Unix time in milliseconds' }),
  state: StateSchema,
  user_status: UserStatusSchema.nullable(),
  sources: z.array(SourceSchema),
  recipients: z.array(RecipientSchema),
  properties: z.array(
    z.union([
      PropertyDateSchema,
      PropertyEnumSchema,
      PropertyBooleanSchema,
      PropertyPasswordSchema,
      PropertyStringSchema,
    ]),
  ),
  permissions: z.array(PermissionSchema),
  permission_preset: z.string().min(1).nullable(),
})

export type ShareSchema = z.infer<typeof ShareSchema>
