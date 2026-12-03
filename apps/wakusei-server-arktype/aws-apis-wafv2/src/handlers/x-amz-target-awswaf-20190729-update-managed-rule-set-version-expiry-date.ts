import { os } from '@orpc/server'
import {
  UpdateManagedRuleSetVersionExpiryDateRequestSchema,
  UpdateManagedRuleSetVersionExpiryDateResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    description:
      '<p>Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to <a>ListAvailableManagedRuleGroupVersions</a> for the managed rule group. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateManagedRuleSetVersionExpiryDateRequestSchema)
  .output(UpdateManagedRuleSetVersionExpiryDateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
