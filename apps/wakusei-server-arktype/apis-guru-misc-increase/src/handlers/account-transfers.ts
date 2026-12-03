import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'account_id?': type('string').describe(
        'Filter Account Transfers to those that originated from the specified Account.',
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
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
    type({
      account_transfer_id: type('string').describe('The identifier of the Account Transfer.'),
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
    type({
      account_transfer_id: type('string').describe(
        'The identifier of the Account Transfer to approve.',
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
    type({
      account_transfer_id: type('string').describe(
        'The identifier of the pending Account Transfer to cancel.',
      ),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
