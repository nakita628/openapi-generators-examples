import { os } from '@orpc/server'
import { ActiveRegionsResponseSchema } from '../components'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['Region'],
    summary: 'Get current active regions',
    description: 'Retrieves the list of supported Neon regions\n',
    successDescription: 'The list of active regions',
  })
  .output(ActiveRegionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
