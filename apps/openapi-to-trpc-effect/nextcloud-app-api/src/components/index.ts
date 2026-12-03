import { Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  app_api: Schema.Struct({
    loglevel: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    version: Schema.String,
  }),
})

export type CapabilitiesSchema = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ExAppConfigSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  configkey: Schema.String,
  configvalue: Schema.String,
  sensitive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ExAppConfigSchema = Schema.Schema.Type<typeof ExAppConfigSchema>

export const ExAppConfigValueSchema = Schema.Struct({
  configkey: Schema.String,
  configvalue: Schema.String,
})

export type ExAppConfigValueSchema = Schema.Schema.Type<typeof ExAppConfigValueSchema>

export const ExAppPreferenceSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  user_id: Schema.String,
  appid: Schema.String,
  configkey: Schema.String,
  configvalue: Schema.String,
  sensitive: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type ExAppPreferenceSchema = Schema.Schema.Type<typeof ExAppPreferenceSchema>

export const FileActionSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  display_name: Schema.String,
  mime: Schema.String,
  permissions: Schema.String,
  order: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  icon: Schema.String,
  action_handler: Schema.String,
  version: Schema.String,
  default_action: Schema.NullOr(Schema.String),
})

export type FileActionSchema = Schema.Schema.Type<typeof FileActionSchema>

export const InitialStateSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  key: Schema.String,
  value: Schema.Struct({}),
})

export type InitialStateSchema = Schema.Schema.Type<typeof InitialStateSchema>

export const NotificationSchema = Schema.Struct({
  app: Schema.String,
  user: Schema.String,
  datetime: Schema.String,
  object_type: Schema.String,
  object_id: Schema.String,
  subject: Schema.String,
  message: Schema.String,
  link: Schema.String,
  icon: Schema.String,
})

export type NotificationSchema = Schema.Schema.Type<typeof NotificationSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMetaSchema = Schema.Schema.Type<typeof OCSMetaSchema>

export const OccCommandSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  description: Schema.String,
  hidden: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  arguments: Schema.Array(Schema.Struct({})),
  options: Schema.Array(Schema.Struct({})),
  usages: Schema.Array(Schema.Struct({})),
  execute_handler: Schema.String,
})

export type OccCommandSchema = Schema.Schema.Type<typeof OccCommandSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  app_api: Schema.Struct({ version: Schema.String }),
})

export type PublicCapabilitiesSchema = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const ScriptSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  path: Schema.String,
  after_app_id: Schema.String,
})

export type ScriptSchema = Schema.Schema.Type<typeof ScriptSchema>

export const StyleSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  type: Schema.String,
  name: Schema.String,
  path: Schema.String,
})

export type StyleSchema = Schema.Schema.Type<typeof StyleSchema>

export const TalkBotSchema = Schema.Struct({ id: Schema.String, secret: Schema.String })

export type TalkBotSchema = Schema.Schema.Type<typeof TalkBotSchema>

export const TaskProcessingProviderSchema = Schema.Struct({
  id: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  app_id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
  display_name: Schema.NullOr(Schema.String),
  task_type: Schema.NullOr(Schema.String),
  provider: Schema.NullOr(Schema.String),
  custom_task_type: Schema.NullOr(Schema.String),
})

export type TaskProcessingProviderSchema = Schema.Schema.Type<typeof TaskProcessingProviderSchema>

export const TopMenuSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  appid: Schema.String,
  name: Schema.String,
  display_name: Schema.String,
  icon: Schema.String,
  admin_required: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type TopMenuSchema = Schema.Schema.Type<typeof TopMenuSchema>
