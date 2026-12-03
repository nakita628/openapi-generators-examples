import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string().exactOptional(),
      LocalGatewayRouteTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      DestinationPrefixListId: z.string().exactOptional(),
      Action: z.literal('DeleteLocalGatewayRoute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRoute',
    description: 'Deletes the specified route from the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
