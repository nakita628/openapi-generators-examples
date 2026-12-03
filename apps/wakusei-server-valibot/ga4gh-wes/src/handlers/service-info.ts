import { os } from '@orpc/server'
import { ServiceInfoSchema } from '../components'

export const getServiceInfo = os
  .route({
    method: 'GET',
    path: '/service-info',
    tags: ['Service Info'],
    summary: 'GetServiceInfo',
    description:
      'Includes information related, but not limited to, the workflow descriptor formats, versions supported, the WES API versions supported, and information about general service availability and access.',
  })
  .output(ServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
