import { Schema } from 'effect'

export const NetworkObjectSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency used for prices for this network.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  mcc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
      jsonSchemaExamples: ['302'],
    }),
  ),
  mnc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Mobile Network Code of the operator.',
      jsonSchemaExamples: ['530'],
    }),
  ),
  networkCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
      jsonSchemaExamples: ['302530'],
    }),
  ),
  networkName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The company/organisational name of the operator.',
      jsonSchemaExamples: ['Keewaytinook Okimakanak'],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost to send a message or make a call to this network',
      jsonSchemaExamples: ['0.00590000'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of network: mobile or landline.',
      jsonSchemaExamples: ['mobile'],
    }),
  ),
})

export type NetworkObjectSchema = Schema.Schema.Type<typeof NetworkObjectSchema>

export const CountryObjectSchema = Schema.Struct({
  countryDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable country name.',
      jsonSchemaExamples: ['Canada'],
    }),
  ),
  countryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable country name.',
      jsonSchemaExamples: ['Canada'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  defaultPrice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default price.',
      jsonSchemaExamples: ['0.00620000'],
    }),
  ),
  dialingPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dialling prefix.', jsonSchemaExamples: ['1'] }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(NetworkObjectSchema).annotate({ description: 'An array of network objects' }),
  ),
})

export type CountryObjectSchema = Schema.Schema.Type<typeof CountryObjectSchema>

export const PricingCountriesResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of countries retrieved.',
      jsonSchemaExamples: ['243'],
    }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(CountryObjectSchema).annotate({ description: 'A list of countries.' }),
  ),
})

export type PricingCountriesResponseSchema = Schema.Schema.Type<
  typeof PricingCountriesResponseSchema
>

export const PricingCountryResponseSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Two letter country code.', jsonSchemaExamples: ['CA'] }),
  ),
  countryDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable country name.',
      jsonSchemaExamples: ['Canada'],
    }),
  ),
  countryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Readable country name.',
      jsonSchemaExamples: ['Canada'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  defaultPrice: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default price.',
      jsonSchemaExamples: ['0.00620000'],
    }),
  ),
  dialingPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dialling prefix.', jsonSchemaExamples: ['1'] }),
  ),
  networks: Schema.optionalKey(
    Schema.Array(NetworkObjectSchema).annotate({ description: 'An array of network objects' }),
  ),
})

export type PricingCountryResponseSchema = Schema.Schema.Type<typeof PricingCountryResponseSchema>
