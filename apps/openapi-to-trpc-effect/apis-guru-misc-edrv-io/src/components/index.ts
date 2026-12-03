import { Schema } from 'effect'

export const Schema1Schema = Schema.Struct({
  location: Schema.optionalKey(Schema.String),
  manufacturer: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.String),
  public: Schema.optionalKey(Schema.Boolean),
})

export type Schema1Schema = Schema.Schema.Type<typeof Schema1Schema>
