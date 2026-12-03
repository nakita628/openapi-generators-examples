import { os } from '@orpc/server'
import { ListPublicServiceTypesResponseSchema } from '../components'

export const getServiceTypes = os
  .route({
    method: 'GET',
    path: '/service_types',
    tags: ['Service'],
    summary: 'List publicly available service types',
    successDescription: 'Response',
  })
  .output(ListPublicServiceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
