import { os } from '@orpc/server'
import { DisablePolicyTypeRequestSchema, DisablePolicyTypeResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128DisablePolicyType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
    description:
      '<p>Disables an organizational policy type in a root. A policy of a certain type can be attached to entities in a root only if that type is enabled in the root. After you perform this operation, you no longer can attach policies of the specified type to that root or to any organizational unit (OU) or account in that root. You can undo this by using the <a>EnablePolicyType</a> operation.</p> <p>This is an asynchronous request that Amazon Web Services performs in the background. If you disable a policy type for a root, it still appears enabled for the organization if <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">all features</a> are enabled for the organization. Amazon Web Services recommends that you first use <a>ListRoots</a> to see the status of policy types for a specified root, and then use this operation.</p> <p>This operation can be called only from the organization\'s management account.</p> <p> To view the status of available policy types in the organization, use <a>DescribeOrganization</a>.</p>',
    successDescription: 'Success',
  })
  .input(DisablePolicyTypeRequestSchema)
  .output(DisablePolicyTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
