import { os } from '@orpc/server'
import { IntegrationsTokenSchema } from '../components'

export const getIntegrationsToken = os
  .route({
    method: 'GET',
    path: '/integrations/token',
    tags: ['Integrations'],
    summary: "Generate a new access token for MotaWord's integrations service",
    description: "Generate a new access token for MotaWord's integrations service",
    successDescription: 'Token',
  })
  .output(IntegrationsTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
