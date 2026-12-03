import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      min_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      users_synced: v.optional(v.string()),
      users_bank: v.optional(v.string()),
      users_bill: v.optional(v.string()),
      accounts_synced: v.optional(v.string()),
      subscriptions_synced: v.optional(v.string()),
      connections_synced: v.optional(v.string()),
      connections_account: v.optional(v.string()),
      transfers_synced: v.optional(v.string()),
      payments_synced: v.optional(v.string()),
      all: v.optional(v.string()),
      detail: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
