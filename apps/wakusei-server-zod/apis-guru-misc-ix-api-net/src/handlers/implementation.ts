import { os } from '@orpc/server'
import { ImplementationResponseSchema } from '../components'

export const getImplementation = os
  .route({
    method: 'GET',
    path: '/implementation',
    tags: ['implementation'],
    description: 'Get the API implementation details.',
    successDescription: 'API Implementation',
  })
  .output(ImplementationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
