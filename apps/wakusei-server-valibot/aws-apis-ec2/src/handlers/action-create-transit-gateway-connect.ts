import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TransportTransitGatewayAttachmentId: v.string(),
      Options: v.pipe(
        v.object({
          Protocol: v.intersect([
            ProtocolValueSchema,
            v.pipe(v.any(), v.description('The tunnel protocol.')),
          ]),
        }),
        v.description('The options for a Connect attachment.'),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateTransitGatewayConnect'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateTransitGatewayConnect'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
