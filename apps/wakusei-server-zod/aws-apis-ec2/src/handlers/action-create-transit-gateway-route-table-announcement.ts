import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    description: 'Advertises a new transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      PeeringAttachmentId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayRouteTableAnnouncement'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    description: 'Advertises a new transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayRouteTableAnnouncement'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
