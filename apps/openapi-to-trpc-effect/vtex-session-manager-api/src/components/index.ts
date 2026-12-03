import { Schema } from 'effect'

export const CountrySchema = Schema.Struct({ value: Schema.String }).annotate({
  jsonSchemaExamples: [{ value: 'BR' }],
})

export type CountrySchema = Schema.Schema.Type<typeof CountrySchema>

export const PostalCodeSchema = Schema.Struct({ value: Schema.String }).annotate({
  jsonSchemaExamples: [{ value: '12345' }],
})

export type PostalCodeSchema = Schema.Schema.Type<typeof PostalCodeSchema>

export const PublicSchema = Schema.Struct({
  country: CountrySchema,
  postalCode: PostalCodeSchema,
}).annotate({ jsonSchemaExamples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] })

export type PublicSchema = Schema.Schema.Type<typeof PublicSchema>

export const CreatenewsessionRequestSchema = Schema.Struct({ public: PublicSchema }).annotate({
  jsonSchemaExamples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
})

export type CreatenewsessionRequestSchema = Schema.Schema.Type<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = Schema.Struct({ value: Schema.String }).annotate({
  jsonSchemaExamples: [{ value: 'patched' }],
})

export type NewValueSchema = Schema.Schema.Type<typeof NewValueSchema>

export const Public1Schema = Schema.Struct({ newValue: NewValueSchema }).annotate({
  jsonSchemaExamples: [{ newValue: { value: 'patched' } }],
})

export type Public1Schema = Schema.Schema.Type<typeof Public1Schema>

export const EditsessionRequestSchema = Schema.Struct({ public: Public1Schema }).annotate({
  jsonSchemaExamples: [{ public: { newValue: { value: 'patched' } } }],
})

export type EditsessionRequestSchema = Schema.Schema.Type<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = Schema.Struct({
  public: PublicSchema,
}).annotate({
  jsonSchemaExamples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
})

export type ModifysessiongettingspecificparametersRequestSchema = Schema.Schema.Type<
  typeof ModifysessiongettingspecificparametersRequestSchema
>
