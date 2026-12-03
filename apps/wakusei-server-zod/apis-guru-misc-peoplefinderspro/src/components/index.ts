import * as z from 'zod'

export const AddressAutoCompleteSchema = z.any()

export type AddressAutoCompleteSchema = z.infer<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = z.any()

export type CallerIDSchema = z.infer<typeof CallerIDSchema>

export const ContactEnrichmentSchema = z.any()

export type ContactEnrichmentSchema = z.infer<typeof ContactEnrichmentSchema>

export const EmailIDSchema = z.any()

export type EmailIDSchema = z.infer<typeof EmailIDSchema>

export const IDVerificationSchema = z.any()

export type IDVerificationSchema = z.infer<typeof IDVerificationSchema>
