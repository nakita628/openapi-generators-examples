import { os } from '@orpc/server'
import { NetlicensingSchema } from '../components'

export const getUtilityLicenseTypes = os
  .route({
    method: 'GET',
    path: '/utility/licenseTypes',
    tags: ['Utility'],
    summary: 'List License Types',
    description: 'Return a list of all License Types supported by the service',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUtilityLicensingModels = os
  .route({
    method: 'GET',
    path: '/utility/licensingModels',
    tags: ['Utility'],
    summary: 'List Licensing Models',
    description: 'Return a list of all licensing models supported by the service',
    successDescription: 'Successful request',
  })
  .output(NetlicensingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
