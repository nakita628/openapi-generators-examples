import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReceiptFilterNameSchema, ReceiptIpFilterSchema } from '../components'

export const getActionCreateReceiptFilter = os
  .route({
    method: 'GET',
    path: '/#Action=CreateReceiptFilter',
    description:
      '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Filter: type({
        Name: type(ReceiptFilterNameSchema).and(
          type('unknown').describe(
            '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
          ),
        ),
        IpFilter: type(ReceiptIpFilterSchema).and(
          type('unknown').describe(
            'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
          ),
        ),
      }).describe(
        '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
      ),
      Action: type("'CreateReceiptFilter'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateReceiptFilter = os
  .route({
    method: 'POST',
    path: '/#Action=CreateReceiptFilter',
    description:
      '<p>Creates a new IP address filter.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateReceiptFilter'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
