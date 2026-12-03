import * as v from 'valibot'

export const AddressAutoCompleteSchema = v.any()

export type AddressAutoCompleteSchema = v.InferOutput<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = v.any()

export type CallerIDSchema = v.InferOutput<typeof CallerIDSchema>

export const ContactEnrichmentSchema = v.any()

export type ContactEnrichmentSchema = v.InferOutput<typeof ContactEnrichmentSchema>

export const EmailIDSchema = v.any()

export type EmailIDSchema = v.InferOutput<typeof EmailIDSchema>

export const IDVerificationSchema = v.any()

export type IDVerificationSchema = v.InferOutput<typeof IDVerificationSchema>
