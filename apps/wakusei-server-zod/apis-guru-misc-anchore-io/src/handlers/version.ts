import { os } from '@orpc/server'
import { ServiceVersionSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    description: 'Returns the version object for the service, including db schema version info',
    successDescription: 'Version object describing version state',
  })
  .output(ServiceVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
