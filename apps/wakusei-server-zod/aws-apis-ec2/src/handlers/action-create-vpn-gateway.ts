import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateVpnGateway = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVpnGateway',
    description:
      '<p>Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AvailabilityZone: z.string().exactOptional(),
      Type: z.literal('ipsec.1'),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      AmazonSideAsn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateVpnGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVpnGateway = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVpnGateway',
    description:
      '<p>Creates a virtual private gateway. A virtual private gateway is the endpoint on the VPC side of your VPN connection. You can create a virtual private gateway before creating the VPC itself.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateVpnGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
