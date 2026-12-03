import * as v from 'valibot'

export const CountrySchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: 'BR' }] }),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const PostalCodeSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: '12345' }] }),
)

export type PostalCodeSchema = v.InferOutput<typeof PostalCodeSchema>

export const PublicSchema = v.pipe(
  v.object({ country: CountrySchema, postalCode: PostalCodeSchema }),
  v.metadata({ examples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] }),
)

export type PublicSchema = v.InferOutput<typeof PublicSchema>

export const CreatenewsessionRequestSchema = v.pipe(
  v.object({ public: PublicSchema }),
  v.metadata({
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  }),
)

export type CreatenewsessionRequestSchema = v.InferOutput<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = v.pipe(
  v.object({ value: v.string() }),
  v.metadata({ examples: [{ value: 'patched' }] }),
)

export type NewValueSchema = v.InferOutput<typeof NewValueSchema>

export const Public1Schema = v.pipe(
  v.object({ newValue: NewValueSchema }),
  v.metadata({ examples: [{ newValue: { value: 'patched' } }] }),
)

export type Public1Schema = v.InferOutput<typeof Public1Schema>

export const EditsessionRequestSchema = v.pipe(
  v.object({ public: Public1Schema }),
  v.metadata({ examples: [{ public: { newValue: { value: 'patched' } } }] }),
)

export type EditsessionRequestSchema = v.InferOutput<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = v.pipe(
  v.object({ public: PublicSchema }),
  v.metadata({
    examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }],
  }),
)

export type ModifysessiongettingspecificparametersRequestSchema = v.InferOutput<
  typeof ModifysessiongettingspecificparametersRequestSchema
>
