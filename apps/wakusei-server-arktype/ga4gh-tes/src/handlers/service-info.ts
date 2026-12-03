import { os } from '@orpc/server'
import { TesServiceInfoSchema } from '../components'

export const getServiceInfo = os
  .route({
    method: 'GET',
    path: '/service-info',
    tags: ['TaskService'],
    summary: 'GetServiceInfo',
    description:
      'Provides information about the service, this structure is based on the\nstandardized GA4GH service info structure. In addition, this endpoint\nwill also provide information about customized storage endpoints offered\nby the TES server.',
  })
  .output(TesServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
