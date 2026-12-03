import { os } from '@orpc/server'
import * as z from 'zod'
import { ProtocolValueSchema, TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayConnect = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayConnect',
    description:
      '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransportTransitGatewayAttachmentId: z.string(),
      Options: z
        .object({
          Protocol: z.intersection(
            ProtocolValueSchema,
            z.any().meta({ description: 'The tunnel protocol.' }),
          ),
        })
        .meta({ description: 'The options for a Connect attachment.' }),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayConnect'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayConnect = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayConnect',
    description:
      '<p>Creates a Connect attachment from a specified transit gateway attachment. A Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a transit gateway and an appliance.</p> <p>A Connect attachment uses an existing VPC or Amazon Web Services Direct Connect attachment as the underlying transport mechanism.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayConnect'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
