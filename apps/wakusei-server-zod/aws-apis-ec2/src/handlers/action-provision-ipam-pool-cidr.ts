import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionProvisionIpamPoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=ProvisionIpamPoolCidr',
    description:
      '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamPoolId: z.string(),
      Cidr: z.string().exactOptional(),
      CidrAuthorizationContext: z
        .object({
          Message: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The plain-text authorization message for the prefix and account.',
                }),
            )
            .exactOptional(),
          Signature: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The signed authorization message for the prefix and account.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
        })
        .exactOptional(),
      NetmaskLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('ProvisionIpamPoolCidr'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionProvisionIpamPoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=ProvisionIpamPoolCidr',
    description:
      '<p>Provision a CIDR to an IPAM pool. You can use this action to provision new CIDRs to a top-level pool or to transfer a CIDR from a top-level pool to a pool within it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/prov-cidr-ipam.html">Provision CIDRs to pools</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ProvisionIpamPoolCidr'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
