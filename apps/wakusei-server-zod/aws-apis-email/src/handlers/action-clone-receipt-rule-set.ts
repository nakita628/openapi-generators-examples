import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCloneReceiptRuleSet = os
  .route({
    method: 'GET',
    path: '/#Action=CloneReceiptRuleSet',
    description:
      '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleSetName: z.string(),
      OriginalRuleSetName: z.string(),
      Action: z.literal('CloneReceiptRuleSet'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCloneReceiptRuleSet = os
  .route({
    method: 'POST',
    path: '/#Action=CloneReceiptRuleSet',
    description:
      '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CloneReceiptRuleSet'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
