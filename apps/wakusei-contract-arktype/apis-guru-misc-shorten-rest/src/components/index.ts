import { type } from 'arktype'

export const DestinationModelSchema = type({
  'country?': type('string').describe(
    'ISO alpha-2 [country code](//en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)',
  ),
  'os?': type('string').describe('Please check the [supported OS list](#tag/OperatingSystems)'),
  url: 'string',
})

export type DestinationModelSchema = typeof DestinationModelSchema.infer

export const MetaTagModelSchema = type({ content: 'string', name: 'string' })

export type MetaTagModelSchema = typeof MetaTagModelSchema.infer

export const SnippetModelSchema = type({
  id: type('string').describe('Please check the [supported snippets list](#tag/Snippets)'),
  'parameters?': type({ '[string]': 'string' }),
})

export type SnippetModelSchema = typeof SnippetModelSchema.infer

export const AliasModelSchema = type({
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destinations?': type(DestinationModelSchema).array(),
  'domainName?': 'string',
  'metatags?': type(MetaTagModelSchema).array(),
  name: 'string',
  'snippets?': type(SnippetModelSchema).array(),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AliasModelSchema = typeof AliasModelSchema.infer

export const ClickModelSchema = type({
  'alias?': 'string',
  'aliasId?': 'string',
  'browser?': 'string',
  'country?': 'string',
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destination?': 'string',
  'domain?': 'string',
  'os?': 'string',
  'referrer?': 'string',
  'userAgent?': 'string',
})

export type ClickModelSchema = typeof ClickModelSchema.infer

export const ClickModelPgSchema = type({
  'accountId?': 'string',
  'alias?': 'string',
  'aliasId?': 'string',
  'browser?': 'string',
  'country?': 'string',
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'destination?': 'string',
  'domain?': 'string',
  'id?': 'number.integer',
  'os?': 'string',
  'referrer?': 'string',
  'userAgent?': 'string',
})

export type ClickModelPgSchema = typeof ClickModelPgSchema.infer

export const ClicksFilterModelSchema = type({
  'aliasId?': type('string').describe('Alias Id'),
  'dateFrom?': type('string').describe('date From'),
  'dateTo?': type('string').describe('date To'),
  'domain?': type('string').describe('Domain name'),
  'lastId?': type('number.integer').describe('last Id'),
})

export type ClicksFilterModelSchema = typeof ClicksFilterModelSchema.infer

export const CreateAliasModelSchema = type({
  'destinations?': type(DestinationModelSchema).array(),
  'metatags?': type(MetaTagModelSchema).array(),
  'snippets?': type(SnippetModelSchema).array(),
})

export type CreateAliasModelSchema = typeof CreateAliasModelSchema.infer

export const CreateAliasResponseModelSchema = type({
  'aliasName?': 'string',
  'domainName?': 'string',
  'shortUrl?': 'string',
})

export type CreateAliasResponseModelSchema = typeof CreateAliasResponseModelSchema.infer

export const GetAliasModelSchema = type({
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'domainName?': 'string',
  'name?': 'string',
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['createdAt', 'domainName', 'name', 'updatedAt'].includes(key) ||
      CreateAliasModelSchema.allows(value),
  ),
)

export type GetAliasModelSchema = typeof GetAliasModelSchema.infer

export const GetAliasesModelSchema = type({ 'aliases?': 'string[]', 'lastId?': 'string' })

export type GetAliasesModelSchema = typeof GetAliasesModelSchema.infer

export const GetClicksModelSchema = type({
  'clicks?': type(ClickModelSchema).array(),
  'lastId?': 'string',
})

export type GetClicksModelSchema = typeof GetClicksModelSchema.infer
