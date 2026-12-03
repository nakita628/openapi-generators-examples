import * as z from 'zod'

export const CountrySchema = z.object({ value: z.string() }).meta({ examples: [{ value: 'BR' }] })

export type CountrySchema = z.infer<typeof CountrySchema>

export const PostalCodeSchema = z
  .object({ value: z.string() })
  .meta({ examples: [{ value: '12345' }] })

export type PostalCodeSchema = z.infer<typeof PostalCodeSchema>

export const PublicSchema = z
  .object({ country: CountrySchema, postalCode: PostalCodeSchema })
  .meta({ examples: [{ country: { value: 'BR' }, postalCode: { value: '12345' } }] })

export type PublicSchema = z.infer<typeof PublicSchema>

export const CreatenewsessionRequestSchema = z
  .object({ public: PublicSchema })
  .meta({ examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }] })

export type CreatenewsessionRequestSchema = z.infer<typeof CreatenewsessionRequestSchema>

export const NewValueSchema = z
  .object({ value: z.string() })
  .meta({ examples: [{ value: 'patched' }] })

export type NewValueSchema = z.infer<typeof NewValueSchema>

export const Public1Schema = z
  .object({ newValue: NewValueSchema })
  .meta({ examples: [{ newValue: { value: 'patched' } }] })

export type Public1Schema = z.infer<typeof Public1Schema>

export const EditsessionRequestSchema = z
  .object({ public: Public1Schema })
  .meta({ examples: [{ public: { newValue: { value: 'patched' } } }] })

export type EditsessionRequestSchema = z.infer<typeof EditsessionRequestSchema>

export const ModifysessiongettingspecificparametersRequestSchema = z
  .object({ public: PublicSchema })
  .meta({ examples: [{ public: { country: { value: 'BR' }, postalCode: { value: '12345' } } }] })

export type ModifysessiongettingspecificparametersRequestSchema = z.infer<
  typeof ModifysessiongettingspecificparametersRequestSchema
>
