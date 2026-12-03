import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionReleaseIpamPoolAllocation = os
  .route({
    method: 'GET',
    path: '/#Action=ReleaseIpamPoolAllocation',
    description:
      '<p>Release an allocation within an IPAM pool. You can only use this action to release manual allocations. To remove an allocation for a resource without deleting the resource, set its monitored state to false using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyIpamResourceCidr.html">ModifyIpamResourceCidr</a>. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/ipam/release-pool-alloc-ipam.html">Release an allocation</a> in the <i>Amazon VPC IPAM User Guide</i>. </p> <note> <p>All EC2 API actions follow an <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/query-api-troubleshooting.html#eventual-consistency">eventual consistency</a> model.</p> </note>',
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
      Cidr: v.string(),
      IpamPoolAllocationId: v.string(),
      Action: v.literal('ReleaseIpamPoolAllocation'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('ReleaseIpamPoolAllocation'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
