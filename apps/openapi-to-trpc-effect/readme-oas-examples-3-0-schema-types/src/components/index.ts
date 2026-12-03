import { Schema } from 'effect'

export const StringEnumSchema = Schema.Literals(['available', 'pending', 'sold'])

export type StringEnumSchema = Schema.Schema.Type<typeof StringEnumSchema>

type CircularType = { string?: string; children?: readonly CircularType[] }

export const CircularSchema: Schema.Codec<CircularType, unknown> = Schema.Struct({
  string: Schema.optionalKey(Schema.String),
  children: Schema.optionalKey(Schema.Array(Schema.suspend(() => CircularSchema))),
})

export type CircularSchema = Schema.Schema.Type<typeof CircularSchema>
