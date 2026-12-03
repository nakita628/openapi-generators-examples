import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProviderDefinitionSchema } from '../components'

export const getAiGatewayProviders = os
  .route({
    method: 'GET',
    path: '/ai-gateway/providers',
    tags: ['aiGateway'],
    summary: 'List AI Gateway providers and models',
    successDescription: 'The mapping of providers and supported models',
  })
  .output(type({ 'providers?': type({ '[string]': ProviderDefinitionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
