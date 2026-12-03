import { type } from 'arktype'

export const NetworkObjectSchema = type({
  'currency?': type('string').describe('The currency used for prices for this network.'),
  'mcc?': type('string').describe(
    'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
  ),
  'mnc?': type('string').describe('The Mobile Network Code of the operator.'),
  'networkCode?': type('string').describe(
    'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
  ),
  'networkName?': type('string').describe('The company/organisational name of the operator.'),
  'price?': type('string').describe('The cost to send a message or make a call to this network'),
  'type?': type('string').describe('The type of network: mobile or landline.'),
})

export type NetworkObjectSchema = typeof NetworkObjectSchema.infer

export const CountryObjectSchema = type({
  'countryDisplayName?': type('string').describe('Readable country name.'),
  'countryName?': type('string').describe('Readable country name.'),
  'currency?': type('string').describe(
    'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
  ),
  'defaultPrice?': type('string').describe('The default price.'),
  'dialingPrefix?': type('string').describe('The dialling prefix.'),
  'networks?': type(NetworkObjectSchema).array().describe('An array of network objects'),
})

export type CountryObjectSchema = typeof CountryObjectSchema.infer

export const PricingCountriesResponseSchema = type({
  'count?': type('string').describe('The number of countries retrieved.'),
  'countries?': type(CountryObjectSchema).array().describe('A list of countries.'),
})

export type PricingCountriesResponseSchema = typeof PricingCountriesResponseSchema.infer

export const PricingCountryResponseSchema = type({
  'countryCode?': type('string').describe('Two letter country code.'),
  'countryDisplayName?': type('string').describe('Readable country name.'),
  'countryName?': type('string').describe('Readable country name.'),
  'currency?': type('string').describe(
    'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
  ),
  'defaultPrice?': type('string').describe('The default price.'),
  'dialingPrefix?': type('string').describe('The dialling prefix.'),
  'networks?': type(NetworkObjectSchema).array().describe('An array of network objects'),
})

export type PricingCountryResponseSchema = typeof PricingCountryResponseSchema.infer
