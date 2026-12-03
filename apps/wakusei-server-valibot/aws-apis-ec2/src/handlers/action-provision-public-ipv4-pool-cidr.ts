import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionProvisionPublicIpv4PoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=ProvisionPublicIpv4PoolCidr',
    description:
      '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IpamPoolId: v.string(),
      PoolId: v.string(),
      NetmaskLength: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Action: v.literal('ProvisionPublicIpv4PoolCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionProvisionPublicIpv4PoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=ProvisionPublicIpv4PoolCidr',
    description:
      '<p>Provision a CIDR to a public IPv4 pool.</p> <p>For more information about IPAM, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/what-is-it-ipam.html">What is IPAM?</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ProvisionPublicIpv4PoolCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
