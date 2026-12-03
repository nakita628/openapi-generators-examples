import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeReceiptRuleSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReceiptRuleSet',
    description:
      '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleSetName: z.string(),
      Action: z.literal('DescribeReceiptRuleSet'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReceiptRuleSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReceiptRuleSet',
    description:
      '<p>Returns the details of the specified receipt rule set.</p> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeReceiptRuleSet'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
