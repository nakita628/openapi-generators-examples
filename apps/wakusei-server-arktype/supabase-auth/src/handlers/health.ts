import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['general'],
    summary: 'Service healthcheck.',
    description: 'Ping this endpoint to receive information about the health of the service.',
    successDescription: 'Service is healthy.\n',
  })
  .output(type({ 'version?': 'string', 'name?': 'string', 'description?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
