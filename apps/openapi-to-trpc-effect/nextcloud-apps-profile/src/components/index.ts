import { Schema } from 'effect'

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMetaSchema = Schema.Schema.Type<typeof OCSMetaSchema>

export const SharedResourceSchema = Schema.Struct({
  label: Schema.String,
  text: Schema.String,
  href: Schema.String,
  img: Schema.String,
  themedIcon: Schema.optionalKey(Schema.Boolean),
})

export type SharedResourceSchema = Schema.Schema.Type<typeof SharedResourceSchema>
