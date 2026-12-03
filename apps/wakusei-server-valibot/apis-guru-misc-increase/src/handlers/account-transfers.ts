import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountTransferListSchema,
  AccountTransferSchema,
  CreateAnAccountTransferParametersSchema,
} from '../components'

export const getAccountTransfers = os
  .route({
    method: 'GET',
    path: '/account_transfers',
    summary: 'List Account Transfers',
    successDescription: 'Account Transfer List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter Account Transfers to those that originated from the specified Account.',
          ),
        ),
      ),
      'created_at.after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
    }),
  )
  .output(AccountTransferListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTransfers = os
  .route({
    method: 'POST',
    path: '/account_transfers',
    summary: 'Create an Account Transfer',
    successDescription: 'Account Transfer',
  })
  .input(CreateAnAccountTransferParametersSchema)
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTransfersAccountTransferId = os
  .route({
    method: 'GET',
    path: '/account_transfers/{account_transfer_id}',
    summary: 'Retrieve an Account Transfer',
    successDescription: 'Account Transfer',
  })
  .input(
    v.object({
      account_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Account Transfer.'),
      ),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTransfersAccountTransferIdApprove = os
  .route({
    method: 'POST',
    path: '/account_transfers/{account_transfer_id}/approve',
    summary: 'Approve an Account Transfer',
    successDescription: 'Account Transfer',
  })
  .input(
    v.object({
      account_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Account Transfer to approve.'),
      ),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTransfersAccountTransferIdCancel = os
  .route({
    method: 'POST',
    path: '/account_transfers/{account_transfer_id}/cancel',
    summary: 'Cancel an Account Transfer',
    successDescription: 'Account Transfer',
  })
  .input(
    v.object({
      account_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the pending Account Transfer to cancel.'),
      ),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
