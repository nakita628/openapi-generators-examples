import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListReceiptFilters = os
  .route({
    method: 'GET',
    path: '/#Action=ListReceiptFilters',
    description:
      '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListReceiptFilters = os
  .route({
    method: 'POST',
    path: '/#Action=ListReceiptFilters',
    description:
      '<p>Lists the IP address filters associated with your AWS account in the current AWS Region.</p> <p>For information about managing IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-ip-filters.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListReceiptFilters'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
