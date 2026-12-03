import { type } from 'arktype'

export const AftermarketListingActionSchema = type({
  listingActionId: type('number.integer').describe('Action Id'),
})

export type AftermarketListingActionSchema = typeof AftermarketListingActionSchema.infer

export const AftermarketListingExpiryCreateSchema = type({
  domain: type('string').describe('Domain name'),
  expiresAt: type('string').describe('Date when the domain expires'),
  losingRegistrarId: type('number.integer >= 1').describe('Losing registrar id for the domain'),
  'pageViewsMonthly?': type('number.integer').describe('Monthly traffic page view for the domain'),
  'revenueMonthly?': type('number.integer').describe(
    'Monthly parking revenue (in USD micro unit) for the domain',
  ),
})

export type AftermarketListingExpiryCreateSchema = typeof AftermarketListingExpiryCreateSchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to a field containing an error, which is referenced by `path`',
  ),
})

export type ErrorFieldSchema = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
})

export type ErrorLimitSchema = typeof ErrorLimitSchema.infer

export const ExpirySchema = type({ 'id?': 'number' })

export type ExpirySchema = typeof ExpirySchema.infer
