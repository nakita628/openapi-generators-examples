import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, VpnGatewayIdSchema } from '../components'

export const getActionDescribeVpnGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpnGateways',
    description:
      '<p>Describes one or more of your virtual private gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      VpnGatewayId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([VpnGatewayIdSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeVpnGateways'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpnGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpnGateways',
    description:
      '<p>Describes one or more of your virtual private gateways.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DescribeVpnGateways'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
