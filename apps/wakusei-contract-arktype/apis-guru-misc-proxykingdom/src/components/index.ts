import { type } from 'arktype'

export const ContinentSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type ContinentSchema = typeof ContinentSchema.infer

export const CountrySchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type CountrySchema = typeof CountrySchema.infer

export const IspSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type IspSchema = typeof IspSchema.infer

export const SubdivisionSchema = type({
  'code?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type SubdivisionSchema = typeof SubdivisionSchema.infer

export const LocationSchema = type({
  'accuracyRadius?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cityName?': 'string | null',
  'continent?': ContinentSchema,
  'country?': CountrySchema,
  'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'postalCode?': 'string | null',
  'subdivisions?': type(type(SubdivisionSchema).array()).or('null'),
  'timezone?': 'string | null',
  '+': 'reject',
})

export type LocationSchema = typeof LocationSchema.infer

export const TimingsSchema = type({
  'connectTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'firstByteTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'responseTime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type TimingsSchema = typeof TimingsSchema.infer

export const ProxySchema = type({
  'accessType?': 'string | null',
  'address?': 'string | null',
  'isSsl?': 'boolean',
  'isp?': IspSchema,
  'lastTested?': 'string | null',
  'location?': LocationSchema,
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'protocol?': 'string | null',
  'timings?': TimingsSchema,
  'uptime?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  '+': 'reject',
})

export type ProxySchema = typeof ProxySchema.infer
