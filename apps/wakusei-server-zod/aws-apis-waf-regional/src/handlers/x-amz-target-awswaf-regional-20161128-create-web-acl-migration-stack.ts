import { os } from '@orpc/server'
import {
  CreateWebACLMigrationStackRequestSchema,
  CreateWebACLMigrationStackResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_Regional_20161128.CreateWebACLMigrationStack',
    description:
      '<p>Creates an AWS CloudFormation WAFV2 template for the specified web ACL in the specified Amazon S3 bucket. Then, in CloudFormation, you create a stack from the template, to create the web ACL and its resources in AWS WAFV2. Use this to migrate your AWS WAF Classic web ACL to the latest version of AWS WAF.</p> <p>This is part of a larger migration procedure for web ACLs from AWS WAF Classic to the latest version of AWS WAF. For the full procedure, including caveats and manual steps to complete the migration and switch over to the new web ACL, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-migrating-from-classic.html">Migrating your AWS WAF Classic resources to AWS WAF</a> in the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. </p>',
    successDescription: 'Success',
  })
  .input(CreateWebACLMigrationStackRequestSchema)
  .output(CreateWebACLMigrationStackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
