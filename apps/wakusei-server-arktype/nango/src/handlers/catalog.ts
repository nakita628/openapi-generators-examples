import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
} from '../components'

export const getCatalogProviders = os
  .route({
    method: 'GET',
    path: '/catalog/providers',
    summary: 'Search the catalog providers',
    description:
      'Returns the APIs Nango supports, with what an agent needs to pick one and set it up. Requires an environment API key.',
    successDescription: 'Successfully returned the matching providers',
  })
  .input(
    type({
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      data: type(CatalogProviderSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogProvidersProvider = os
  .route({
    method: 'GET',
    path: '/catalog/providers/{provider}',
    summary: 'Get a catalog provider',
    description:
      'Returns one provider from the catalog by its slug. Requires an environment API key.',
    successDescription: 'Successfully returned the provider',
  })
  .input(type({ provider: type('string') }))
  .output(type({ data: CatalogProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogProvidersProviderFunctions = os
  .route({
    method: 'GET',
    path: '/catalog/providers/{provider}/functions',
    summary: "List a catalog provider's functions",
    description:
      'Returns the prebuilt functions Nango offers for a provider. Requires an environment API key.',
    successDescription: "Successfully returned the provider's functions, sorted by name",
  })
  .input(
    type({
      provider: type('string'),
      'type?': type("'sync' | 'tool'"),
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      data: type(CatalogFunctionSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCatalogProvidersProviderFunctionsName = os
  .route({
    method: 'GET',
    path: '/catalog/providers/{provider}/functions/{name}',
    summary: 'Get a catalog function',
    description:
      'Returns one prebuilt function with its input and output schemas. Requires an environment API key.',
    successDescription: 'Successfully returned the function',
  })
  .input(type({ provider: type('string'), name: type('string'), 'type?': type("'sync' | 'tool'") }))
  .output(type({ data: CatalogFunctionDetailSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
