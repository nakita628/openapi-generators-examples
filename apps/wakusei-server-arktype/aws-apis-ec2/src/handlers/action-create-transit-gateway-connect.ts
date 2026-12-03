import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      TransportTransitGatewayAttachmentId: type('string'),
      Options: type({
        Protocol: type(ProtocolValueSchema).and(type('unknown').describe('The tunnel protocol.')),
      }).describe('The options for a Connect attachment.'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayConnect'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateTransitGatewayConnect'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
