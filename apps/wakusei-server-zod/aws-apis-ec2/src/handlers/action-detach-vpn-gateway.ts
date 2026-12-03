import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDetachVpnGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DetachVpnGateway',
    description:
      "<p>Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described).</p> <p>You must wait for the attachment's state to switch to <code>detached</code> before you can delete the VPC or attach a different VPC to the virtual private gateway.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpcId: z.string(),
      VpnGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DetachVpnGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachVpnGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DetachVpnGateway',
    description:
      "<p>Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described).</p> <p>You must wait for the attachment's state to switch to <code>detached</code> before you can delete the VPC or attach a different VPC to the virtual private gateway.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DetachVpnGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
