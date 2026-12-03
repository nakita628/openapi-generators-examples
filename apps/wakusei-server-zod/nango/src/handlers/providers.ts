import { os } from '@orpc/server'
import * as z from 'zod'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

export const getProviders = os
  .route({
    method: 'GET',
    path: '/providers',
    summary: 'List all providers',
    description: 'Returns a list of all available providers',
    successDescription: 'Successfully returned a list of available providers',
  })
  .output(z.object({ data: z.array(ProviderSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProvider = os
  .route({
    method: 'GET',
    path: '/providers/{provider}',
    summary: 'Get a provider',
    description: 'Returns a specific provider',
    successDescription: 'Successfully returned a specific provider',
  })
  .input(z.object({ provider: z.string() }))
  .output(z.object({ data: ProviderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProviderTemplates = os
  .route({
    method: 'GET',
    path: '/providers/{provider}/templates',
    summary: 'List provider templates',
    description:
      'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
    successDescription: "Successfully returned the provider's template functions",
  })
  .input(z.object({ provider: z.string() }))
  .output(z.object({ data: z.array(ProviderTemplateFunctionSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
