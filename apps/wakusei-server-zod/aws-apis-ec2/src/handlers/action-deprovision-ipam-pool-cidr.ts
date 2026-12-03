import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeprovisionIpamPoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionIpamPoolCidr',
    description:
      'Deprovision a CIDR provisioned from an IPAM pool. If you deprovision a CIDR from a pool that has a source pool, the CIDR is recycled back into the source pool. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/depro-pool-cidr-ipam.html">Deprovision pool CIDRs</a> in the <i>Amazon VPC IPAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamPoolId: z.string(),
      Cidr: z.string().exactOptional(),
      Action: z.literal('DeprovisionIpamPoolCidr'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DeprovisionIpamPoolCidr'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
