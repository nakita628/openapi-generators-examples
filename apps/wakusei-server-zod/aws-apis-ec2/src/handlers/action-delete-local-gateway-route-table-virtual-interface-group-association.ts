import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Deletes a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Deletes a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
