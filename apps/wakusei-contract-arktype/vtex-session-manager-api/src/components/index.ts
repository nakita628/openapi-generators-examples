import { type } from 'arktype'

export const CountrySchema = type({ value: 'string' })

export type CountrySchema = typeof CountrySchema.infer

export const PostalCodeSchema = type({ value: 'string' })

export type PostalCodeSchema = typeof PostalCodeSchema.infer

export const PublicSchema = type({ country: CountrySchema, postalCode: PostalCodeSchema })

export type PublicSchema = typeof PublicSchema.infer

export const CreatenewsessionRequestSchema = type({ public: PublicSchema })

export type CreatenewsessionRequestSchema = typeof CreatenewsessionRequestSchema.infer

export const NewValueSchema = type({ value: 'string' })

export type NewValueSchema = typeof NewValueSchema.infer

export const Public1Schema = type({ newValue: NewValueSchema })

export type Public1Schema = typeof Public1Schema.infer

export const EditsessionRequestSchema = type({ public: Public1Schema })

export type EditsessionRequestSchema = typeof EditsessionRequestSchema.infer

export const ModifysessiongettingspecificparametersRequestSchema = type({ public: PublicSchema })

export type ModifysessiongettingspecificparametersRequestSchema =
  typeof ModifysessiongettingspecificparametersRequestSchema.infer
