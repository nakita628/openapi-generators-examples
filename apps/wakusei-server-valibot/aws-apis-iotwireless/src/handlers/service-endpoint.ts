import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetServiceEndpointResponseSchema } from '../components'

export const getServiceEndpoint = os
  .route({
    method: 'GET',
    path: '/service-endpoint',
    description:
      'Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections.',
    successDescription: 'Success',
  })
  .input(v.object({ serviceType: v.optional(v.picklist(['CUPS', 'LNS'])) }))
  .output(GetServiceEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
