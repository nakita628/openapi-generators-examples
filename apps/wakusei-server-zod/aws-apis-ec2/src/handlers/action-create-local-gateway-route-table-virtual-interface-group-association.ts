import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Creates a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableId: z.string(),
      LocalGatewayVirtualInterfaceGroupId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Creates a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
