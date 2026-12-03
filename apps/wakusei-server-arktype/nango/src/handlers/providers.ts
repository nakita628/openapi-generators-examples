import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProviderSchema, ProviderTemplateFunctionSchema } from '../components'

export const getProviders = os
  .route({
    method: 'GET',
    path: '/providers',
    summary: 'List all providers',
    description: 'Returns a list of all available providers',
    successDescription: 'Successfully returned a list of available providers',
  })
  .output(type({ data: type(ProviderSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProvidersProvider = os
  .route({
    method: 'GET',
    path: '/providers/{provider}',
    summary: 'Get a provider',
    description: 'Returns a specific provider',
    successDescription: 'Successfully returned a specific provider',
  })
  .input(type({ provider: type('string') }))
  .output(type({ data: ProviderSchema }))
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
  .input(type({ provider: type('string') }))
  .output(type({ data: type(ProviderTemplateFunctionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
