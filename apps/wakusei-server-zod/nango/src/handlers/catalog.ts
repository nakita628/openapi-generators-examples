import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      search: z.string().min(1).max(255).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CatalogProviderSchema),
      pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
  .input(z.object({ provider: z.string() }))
  .output(z.object({ data: CatalogProviderSchema }))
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
    z.object({
      provider: z.string(),
      type: z.enum(['sync', 'tool']).exactOptional(),
      search: z.string().min(1).max(255).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(CatalogFunctionSchema),
      pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
    z.object({
      provider: z.string(),
      name: z.string(),
      type: z.enum(['sync', 'tool']).exactOptional(),
    }),
  )
  .output(z.object({ data: CatalogFunctionDetailSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
