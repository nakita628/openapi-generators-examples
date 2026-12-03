import { os } from '@orpc/server'
import { ListManagedRuleSetsRequestSchema, ListManagedRuleSetsResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListManagedRuleSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
    description:
      '<p>Retrieves the managed rule sets that you own. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListManagedRuleSetsRequestSchema)
  .output(ListManagedRuleSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
