import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionReleaseIpamPoolAllocation = os
  .route({
    method: 'GET',
    path: '/#Action=ReleaseIpamPoolAllocation',
    description:
      '<p>Release an allocation within an IPAM pool. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyIpamResourceCidr.html">ModifyIpamResourceCidr</a>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/release-pool-alloc-ipam.html">Release an allocation</a> in the <i>Amazon VPC IPAM User Guide</i>. </p> <note> <p>All EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      IpamPoolId: z.string(),
      Cidr: z.string(),
      IpamPoolAllocationId: z.string(),
      Action: z.literal('ReleaseIpamPoolAllocation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReleaseIpamPoolAllocation = os
  .route({
    method: 'POST',
    path: '/#Action=ReleaseIpamPoolAllocation',
    description:
      '<p>Release an allocation within an IPAM pool. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyIpamResourceCidr.html">ModifyIpamResourceCidr</a>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/release-pool-alloc-ipam.html">Release an allocation</a> in the <i>Amazon VPC IPAM User Guide</i>. </p> <note> <p>All EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ReleaseIpamPoolAllocation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
