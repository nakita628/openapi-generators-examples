import { Schema } from 'effect'

export const AppSchema = Schema.Struct({ appId: Schema.String, appName: Schema.String })

export type AppSchema = Schema.Schema.Type<typeof AppSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMetaSchema = Schema.Schema.Type<typeof OCSMetaSchema>
