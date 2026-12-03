import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAttachVpnGateway = os
  .route({
    method: 'GET',
    path: '/#Action=AttachVpnGateway',
    description:
      '<p>Attaches a virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpcId: z.string(),
      VpnGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AttachVpnGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachVpnGateway = os
  .route({
    method: 'POST',
    path: '/#Action=AttachVpnGateway',
    description:
      '<p>Attaches a virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AttachVpnGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
