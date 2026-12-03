import * as v from 'valibot'

export const NetworkObjectSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('The currency used for prices for this network.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    mcc: v.pipe(
      v.string(),
      v.description(
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
      ),
      v.metadata({ examples: ['302'] }),
    ),
    mnc: v.pipe(
      v.string(),
      v.description('The Mobile Network Code of the operator.'),
      v.metadata({ examples: ['530'] }),
    ),
    networkCode: v.pipe(
      v.string(),
      v.description(
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
      ),
      v.metadata({ examples: ['302530'] }),
    ),
    networkName: v.pipe(
      v.string(),
      v.description('The company/organisational name of the operator.'),
      v.metadata({ examples: ['Keewaytinook Okimakanak'] }),
    ),
    price: v.pipe(
      v.string(),
      v.description('The cost to send a message or make a call to this network'),
      v.metadata({ examples: ['0.00590000'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of network: mobile or landline.'),
      v.metadata({ examples: ['mobile'] }),
    ),
  }),
)

export type NetworkObjectSchema = v.InferOutput<typeof NetworkObjectSchema>

export const CountryObjectSchema = v.partial(
  v.object({
    countryDisplayName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    countryName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
    defaultPrice: v.pipe(
      v.string(),
      v.description('The default price.'),
      v.metadata({ examples: ['0.00620000'] }),
    ),
    dialingPrefix: v.pipe(
      v.string(),
      v.description('The dialling prefix.'),
      v.metadata({ examples: ['1'] }),
    ),
    networks: v.pipe(v.array(NetworkObjectSchema), v.description('An array of network objects')),
  }),
)

export type CountryObjectSchema = v.InferOutput<typeof CountryObjectSchema>

export const PricingCountriesResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description('The number of countries retrieved.'),
      v.metadata({ examples: ['243'] }),
    ),
    countries: v.pipe(v.array(CountryObjectSchema), v.description('A list of countries.')),
  }),
)

export type PricingCountriesResponseSchema = v.InferOutput<typeof PricingCountriesResponseSchema>

export const PricingCountryResponseSchema = v.partial(
  v.object({
    countryCode: v.pipe(
      v.string(),
      v.description('Two letter country code.'),
      v.metadata({ examples: ['CA'] }),
    ),
    countryDisplayName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    countryName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
    defaultPrice: v.pipe(
      v.string(),
      v.description('The default price.'),
      v.metadata({ examples: ['0.00620000'] }),
    ),
    dialingPrefix: v.pipe(
      v.string(),
      v.description('The dialling prefix.'),
      v.metadata({ examples: ['1'] }),
    ),
    networks: v.pipe(v.array(NetworkObjectSchema), v.description('An array of network objects')),
  }),
)

export type PricingCountryResponseSchema = v.InferOutput<typeof PricingCountryResponseSchema>
