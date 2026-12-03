import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      data: v.array(CatalogProviderSchema),
      pagination: v.object({
        total: v.pipe(v.number(), v.integer()),
        page: v.pipe(v.number(), v.integer()),
        limit: v.pipe(v.number(), v.integer()),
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
  .input(v.object({ provider: v.string() }))
  .output(v.object({ data: CatalogProviderSchema }))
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
    v.object({
      provider: v.string(),
      type: v.optional(v.picklist(['sync', 'tool'])),
      search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      data: v.array(CatalogFunctionSchema),
      pagination: v.object({
        total: v.pipe(v.number(), v.integer()),
        page: v.pipe(v.number(), v.integer()),
        limit: v.pipe(v.number(), v.integer()),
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
  .input(
    v.object({
      provider: v.string(),
      name: v.string(),
      type: v.optional(v.picklist(['sync', 'tool'])),
    }),
  )
  .output(v.object({ data: CatalogFunctionDetailSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
