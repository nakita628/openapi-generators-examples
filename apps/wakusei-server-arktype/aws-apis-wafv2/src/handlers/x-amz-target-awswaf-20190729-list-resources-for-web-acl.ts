import { os } from '@orpc/server'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729ListResourcesForWebACL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
    description:
      'Retrieves an array of the Amazon Resource Names (ARNs) for the regional resources that are associated with the specified web ACL. If you want the list of Amazon CloudFront resources, use the CloudFront call <code>ListDistributionsByWebACLId</code>. ',
    successDescription: 'Success',
  })
  .input(ListResourcesForWebACLRequestSchema)
  .output(ListResourcesForWebACLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
