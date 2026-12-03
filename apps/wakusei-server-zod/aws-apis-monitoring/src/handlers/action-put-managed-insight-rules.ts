import { os } from '@orpc/server'
import * as z from 'zod'
import { ManagedRuleSchema } from '../components'

export const getActionPutManagedInsightRules = os
  .route({
    method: 'GET',
    path: '/#Action=PutManagedInsightRules',
    description:
      ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ManagedRules: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ManagedRuleSchema),
      ),
      Action: z.literal('PutManagedInsightRules'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutManagedInsightRules = os
  .route({
    method: 'POST',
    path: '/#Action=PutManagedInsightRules',
    description:
      ' Creates a managed Contributor Insights rule for a specified Amazon Web Services resource. When you enable a managed rule, you create a Contributor Insights rule that collects data from Amazon Web Services services. You cannot edit these rules with <code>PutInsightRule</code>. The rules can be enabled, disabled, and deleted using <code>EnableInsightRules</code>, <code>DisableInsightRules</code>, and <code>DeleteInsightRules</code>. If a previously created managed rule is currently disabled, a subsequent call to this API will re-enable it. Use <code>ListManagedInsightRules</code> to describe all available rules. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('PutManagedInsightRules'), Version: z.literal('2010-08-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
