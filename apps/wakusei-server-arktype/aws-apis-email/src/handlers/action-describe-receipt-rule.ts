import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeReceiptRule = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReceiptRule',
    description:
      '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      RuleSetName: type('string'),
      RuleName: type('string'),
      Action: type("'DescribeReceiptRule'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReceiptRule = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReceiptRule',
    description:
      '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeReceiptRule'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
