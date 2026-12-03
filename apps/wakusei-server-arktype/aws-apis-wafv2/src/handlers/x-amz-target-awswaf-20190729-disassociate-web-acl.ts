import { os } from '@orpc/server'
import { DisassociateWebACLRequestSchema, DisassociateWebACLResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729DisassociateWebACL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
    description:
      '<p>Disassociates the specified regional application resource from any existing web ACL association. A resource can have at most one web ACL association. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>For Amazon CloudFront, don\'t use this call. Instead, use your CloudFront distribution configuration. To disassociate a web ACL, provide an empty web ACL ID in the CloudFront call <code>UpdateDistribution</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> in the <i>Amazon CloudFront API Reference</i>. </p>',
    successDescription: 'Success',
  })
  .input(DisassociateWebACLRequestSchema)
  .output(DisassociateWebACLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
