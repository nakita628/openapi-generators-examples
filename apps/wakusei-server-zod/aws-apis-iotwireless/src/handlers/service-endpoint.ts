import { os } from '@orpc/server'
import * as z from 'zod'
import { GetServiceEndpointResponseSchema } from '../components'

export const getServiceEndpoint = os
  .route({
    method: 'GET',
    path: '/service-endpoint',
    description:
      'Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections.',
    successDescription: 'Success',
  })
  .input(z.object({ serviceType: z.enum(['CUPS', 'LNS']).exactOptional() }))
  .output(GetServiceEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
