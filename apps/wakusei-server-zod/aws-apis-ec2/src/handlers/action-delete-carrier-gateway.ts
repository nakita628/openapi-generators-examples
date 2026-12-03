import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteCarrierGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCarrierGateway',
    description:
      '<p>Deletes a carrier gateway.</p> <important> <p>If you do not delete the route that contains the carrier gateway as the Target, the route is a blackhole route. For information about how to delete a route, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteRoute.html">DeleteRoute</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CarrierGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteCarrierGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCarrierGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCarrierGateway',
    description:
      '<p>Deletes a carrier gateway.</p> <important> <p>If you do not delete the route that contains the carrier gateway as the Target, the route is a blackhole route. For information about how to delete a route, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeleteRoute.html">DeleteRoute</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteCarrierGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
