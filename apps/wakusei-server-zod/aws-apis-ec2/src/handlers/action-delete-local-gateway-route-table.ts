import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteLocalGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteLocalGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
