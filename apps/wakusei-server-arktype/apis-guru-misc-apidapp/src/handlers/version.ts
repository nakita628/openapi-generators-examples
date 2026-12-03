import { os } from '@orpc/server'
import { EmptySchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    description: 'Get API version info',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
