import { os } from '@orpc/server'
import * as z from 'zod'
import { ProviderDefinitionSchema } from '../components'

export const getAiGatewayProviders = os
  .route({
    method: 'GET',
    path: '/ai-gateway/providers',
    tags: ['aiGateway'],
    summary: 'List AI Gateway providers and models',
    successDescription: 'The mapping of providers and supported models',
  })
  .output(z.object({ providers: z.record(z.string(), ProviderDefinitionSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
