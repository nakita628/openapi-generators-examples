import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeActiveReceiptRuleSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeActiveReceiptRuleSet',
    description:
      '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeActiveReceiptRuleSet'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeActiveReceiptRuleSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeActiveReceiptRuleSet',
    description:
      '<p>Returns the metadata and receipt rules for the receipt rule set that is currently active.</p> <p>For information about setting up receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeActiveReceiptRuleSet'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
