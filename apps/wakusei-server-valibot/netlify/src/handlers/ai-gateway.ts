import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProviderDefinitionSchema } from '../components'

export const getAiGatewayProviders = os
  .route({
    method: 'GET',
    path: '/ai-gateway/providers',
    tags: ['aiGateway'],
    summary: 'List AI Gateway providers and models',
    successDescription: 'The mapping of providers and supported models',
  })
  .output(v.partial(v.object({ providers: v.record(v.string(), ProviderDefinitionSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
