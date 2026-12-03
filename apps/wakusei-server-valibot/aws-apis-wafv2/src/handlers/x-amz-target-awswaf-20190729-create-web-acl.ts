import { os } from '@orpc/server'
import { CreateWebACLRequestSchema, CreateWebACLResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729CreateWebACL = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
    description:
      '<p>Creates a <a>WebACL</a> per the specifications provided.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
    successDescription: 'Success',
  })
  .input(CreateWebACLRequestSchema)
  .output(CreateWebACLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
