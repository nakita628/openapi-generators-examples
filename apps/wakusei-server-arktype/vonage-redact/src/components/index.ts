import { type } from 'arktype'

export const ErrorInvalidIdSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorInvalidIdSchema = typeof ErrorInvalidIdSchema.infer

export const ErrorInvalidJsonSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid JSON')

export type ErrorInvalidJsonSchema = typeof ErrorInvalidJsonSchema.infer

export const ErrorPrematureRedactionSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Premature Redaction')

export type ErrorPrematureRedactionSchema = typeof ErrorPrematureRedactionSchema.infer

export const ErrorThrottledSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorThrottledSchema = typeof ErrorThrottledSchema.infer

export const ErrorUnauthorizedSchema = type({
  error_title: type('string').describe('Error title'),
  type: type('string').describe('Machine readable error type'),
})

export type ErrorUnauthorizedSchema = typeof ErrorUnauthorizedSchema.infer

export const ErrorUnprovisionedSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Unprovisioned')

export type ErrorUnprovisionedSchema = typeof ErrorUnprovisionedSchema.infer

export const ErrorUnsupportedProductSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Unsupported Product')

export type ErrorUnsupportedProductSchema = typeof ErrorUnsupportedProductSchema.infer

export const RedactTransactionSchema = type({
  id: type('string').describe('The transaction ID to redact'),
  product: type(
    "'sms' | 'voice' | 'number-insight' | 'verify' | 'verify-sdk' | 'messages'",
  ).describe('Product name that the ID provided relates to'),
  type: type("'inbound' | 'outbound'").describe('Required if redacting SMS data'),
})

export type RedactTransactionSchema = typeof RedactTransactionSchema.infer
