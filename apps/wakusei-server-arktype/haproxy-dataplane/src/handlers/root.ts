import { os } from '@orpc/server'
import { EndpointsSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Discovery'],
    summary: 'Return list of root endpoints',
    description: 'Returns a list of root endpoints.',
    successDescription: 'Success',
  })
  .output(EndpointsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
