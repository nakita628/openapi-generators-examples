import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInvoicing = os
  .route({
    method: 'GET',
    path: '/invoicing',
    tags: ['Banks'],
    summary: 'Get invoicing data for a given period (default is the current month).',
    description:
      'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(
    type({
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'users_synced?': type('string'),
      'users_bank?': type('string'),
      'users_bill?': type('string'),
      'accounts_synced?': type('string'),
      'subscriptions_synced?': type('string'),
      'connections_synced?': type('string'),
      'connections_account?': type('string'),
      'transfers_synced?': type('string'),
      'payments_synced?': type('string'),
      'all?': type('string'),
      'detail?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
