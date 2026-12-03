import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteReceiptFilter = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteReceiptFilter',
    description:
      '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      FilterName: type('string'),
      Action: type("'DeleteReceiptFilter'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteReceiptFilter = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteReceiptFilter',
    description:
      '<p>Deletes the specified IP address filter.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteReceiptFilter'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
