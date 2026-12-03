import { type } from 'arktype'

export const StateSchema = type({
  'label?': type('string').describe('The localized name of the state, province, or territory'),
  'stateKey?': type('string').describe('The state code'),
})

export type StateSchema = typeof StateSchema.infer

export const CountrySchema = type({
  'callingCode?': type('string').describe(
    'The calling code prefix used for phone numbers in this country',
  ),
  'countryKey?': type('string').describe('The ISO country-code'),
  'label?': type('string').describe('The localized name of the country'),
  'states?': type(StateSchema).array().describe('List of states/provinces in this country'),
})

export type CountrySchema = typeof CountrySchema.infer

export const ArrayOfCountrySchema = type(CountrySchema).array()

export type ArrayOfCountrySchema = typeof ArrayOfCountrySchema.infer

export const CountrySummarySchema = type({
  'callingCode?': type('string').describe(
    'The calling code prefix used for phone numbers in this country',
  ),
  'countryKey?': type('string').describe('The ISO country-code'),
  'label?': type('string').describe('The localized name of the country'),
})

export type CountrySummarySchema = typeof CountrySummarySchema.infer

export const ArrayOfCountrySummarySchema = type(CountrySummarySchema).array()

export type ArrayOfCountrySummarySchema = typeof ArrayOfCountrySummarySchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    'JSONPath referring to the field within the submitted data containing an error',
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
  'stack?': type('string[]').describe(
    'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
  ),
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
  'stack?': type('string[]').describe(
    'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
  ),
})

export type ErrorLimitSchema = typeof ErrorLimitSchema.infer
