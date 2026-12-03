import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetReceiptRulePosition = os
  .route({
    method: 'GET',
    path: '/#Action=SetReceiptRulePosition',
    description:
      '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RuleSetName: z.string(),
      RuleName: z.string(),
      After: z.string().exactOptional(),
      Action: z.literal('SetReceiptRulePosition'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetReceiptRulePosition = os
  .route({
    method: 'POST',
    path: '/#Action=SetReceiptRulePosition',
    description:
      '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('SetReceiptRulePosition'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
