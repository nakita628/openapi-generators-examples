import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeprovisionIpamPoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionIpamPoolCidr',
    description:
      'Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/depro-pool-cidr-ipam.html">Deprovision pool CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.',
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
      Cidr: v.optional(v.string()),
      Action: v.literal('DeprovisionIpamPoolCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeprovisionIpamPoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=DeprovisionIpamPoolCidr',
    description:
      'Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/depro-pool-cidr-ipam.html">Deprovision pool CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeprovisionIpamPoolCidr'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
