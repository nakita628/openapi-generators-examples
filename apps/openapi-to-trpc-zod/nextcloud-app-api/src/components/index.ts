import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  app_api: z.object({
    loglevel: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    version: z.string(),
  }),
})

export type CapabilitiesSchema = z.infer<typeof CapabilitiesSchema>

export const ExAppConfigSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  configkey: z.string(),
  configvalue: z.string(),
  sensitive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ExAppConfigSchema = z.infer<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = z.object({ configkey: z.string(), configvalue: z.string() })

export type ExAppConfigValueSchema = z.infer<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  user_id: z.string(),
  appid: z.string(),
  configkey: z.string(),
  configvalue: z.string(),
  sensitive: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ExAppPreferenceSchema = z.infer<typeof ExAppPreferenceSchema>

export const FileActionSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  display_name: z.string(),
  mime: z.string(),
  permissions: z.string(),
  order: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  icon: z.string(),
  action_handler: z.string(),
  version: z.string(),
  default_action: z.string().nullable(),
})

export type FileActionSchema = z.infer<typeof FileActionSchema>

export const InitialStateSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  key: z.string(),
  value: z.object({}),
})

export type InitialStateSchema = z.infer<typeof InitialStateSchema>

export const NotificationSchema = z.object({
  app: z.string(),
  user: z.string(),
  datetime: z.string(),
  object_type: z.string(),
  object_id: z.string(),
  subject: z.string(),
  message: z.string(),
  link: z.string(),
  icon: z.string(),
})

export type NotificationSchema = z.infer<typeof NotificationSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const OccCommandSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  description: z.string(),
  hidden: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  arguments: z.array(z.object({})),
  options: z.array(z.object({})),
  usages: z.array(z.object({})),
  execute_handler: z.string(),
})

export type OccCommandSchema = z.infer<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = z.object({ app_api: z.object({ version: z.string() }) })

export type PublicCapabilitiesSchema = z.infer<typeof PublicCapabilitiesSchema>

export const ScriptSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  path: z.string(),
  after_app_id: z.string(),
})

export type ScriptSchema = z.infer<typeof ScriptSchema>

export const StyleSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  type: z.string(),
  name: z.string(),
  path: z.string(),
})

export type StyleSchema = z.infer<typeof StyleSchema>

export const TalkBotSchema = z.object({ id: z.string(), secret: z.string() })

export type TalkBotSchema = z.infer<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  app_id: z.string().nullable(),
  name: z.string().nullable(),
  display_name: z.string().nullable(),
  task_type: z.string().nullable(),
  provider: z.string().nullable(),
  custom_task_type: z.string().nullable(),
})

export type TaskProcessingProviderSchema = z.infer<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  appid: z.string(),
  name: z.string(),
  display_name: z.string(),
  icon: z.string(),
  admin_required: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TopMenuSchema = z.infer<typeof TopMenuSchema>
