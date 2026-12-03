import { os } from '@orpc/server'
import { ApiVersionSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['API Information'],
    summary: 'API version',
    description: 'Retrieves API Specification version information',
    successDescription: 'Version of API',
  })
  .output(ApiVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
