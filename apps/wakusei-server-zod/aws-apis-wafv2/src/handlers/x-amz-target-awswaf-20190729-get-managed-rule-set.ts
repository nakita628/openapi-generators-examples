import { os } from '@orpc/server'
import { GetManagedRuleSetRequestSchema, GetManagedRuleSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetManagedRuleSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
    description:
      '<p>Retrieves the specified managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetManagedRuleSetRequestSchema)
  .output(GetManagedRuleSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
