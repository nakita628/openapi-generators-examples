import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckTransferListSchema,
  CheckTransferSchema,
  CreateACheckTransferParametersSchema,
} from '../components'

export const getCheckTransfers = os
  .route({
    method: 'GET',
    path: '/check_transfers',
    summary: 'List Check Transfers',
    successDescription: 'Check Transfer List',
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
        'Filter Check Transfers to those that originated from the specified Account.',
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
  .output(CheckTransferListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckTransfers = os
  .route({
    method: 'POST',
    path: '/check_transfers',
    summary: 'Create a Check Transfer',
    successDescription: 'Check Transfer',
  })
  .input(CreateACheckTransferParametersSchema)
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCheckTransfersCheckTransferId = os
  .route({
    method: 'GET',
    path: '/check_transfers/{check_transfer_id}',
    summary: 'Retrieve a Check Transfer',
    successDescription: 'Check Transfer',
  })
  .input(
    type({ check_transfer_id: type('string').describe('The identifier of the Check Transfer.') }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckTransfersCheckTransferIdApprove = os
  .route({
    method: 'POST',
    path: '/check_transfers/{check_transfer_id}/approve',
    summary: 'Approve a Check Transfer',
    successDescription: 'Check Transfer',
  })
  .input(
    type({
      check_transfer_id: type('string').describe(
        'The identifier of the Check Transfer to approve.',
      ),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckTransfersCheckTransferIdCancel = os
  .route({
    method: 'POST',
    path: '/check_transfers/{check_transfer_id}/cancel',
    summary: 'Cancel a pending Check Transfer',
    successDescription: 'Check Transfer',
  })
  .input(
    type({
      check_transfer_id: type('string').describe(
        'The identifier of the pending Check Transfer to cancel.',
      ),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckTransfersCheckTransferIdStopPayment = os
  .route({
    method: 'POST',
    path: '/check_transfers/{check_transfer_id}/stop_payment',
    summary: 'Request a stop payment on a Check Transfer',
    successDescription: 'Check Transfer',
  })
  .input(
    type({ check_transfer_id: type('string').describe('The identifier of the Check Transfer.') }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
