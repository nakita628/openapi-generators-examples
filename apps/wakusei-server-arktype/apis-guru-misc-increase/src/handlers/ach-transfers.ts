import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AchTransferListSchema,
  AchTransferSchema,
  CreateAnAchTransferParametersSchema,
} from '../components'

export const getAchTransfers = os
  .route({
    method: 'GET',
    path: '/ach_transfers',
    summary: 'List ACH Transfers',
    successDescription: 'ACH Transfer List',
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
        'Filter ACH Transfers to those that originated from the specified Account.',
      ),
      'external_account_id?': type('string').describe(
        'Filter ACH Transfers to those made to the specified External Account.',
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
  .output(AchTransferListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAchTransfers = os
  .route({
    method: 'POST',
    path: '/ach_transfers',
    summary: 'Create an ACH Transfer',
    successDescription: 'ACH Transfer',
  })
  .input(CreateAnAchTransferParametersSchema)
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAchTransfersAchTransferId = os
  .route({
    method: 'GET',
    path: '/ach_transfers/{ach_transfer_id}',
    summary: 'Retrieve an ACH Transfer',
    successDescription: 'ACH Transfer',
  })
  .input(type({ ach_transfer_id: type('string').describe('The identifier of the ACH Transfer.') }))
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAchTransfersAchTransferIdApprove = os
  .route({
    method: 'POST',
    path: '/ach_transfers/{ach_transfer_id}/approve',
    summary: 'Approve an ACH Transfer',
    description: 'Approves an ACH Transfer in a pending_approval state.',
    successDescription: 'ACH Transfer',
  })
  .input(
    type({
      ach_transfer_id: type('string').describe('The identifier of the ACH Transfer to approve.'),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAchTransfersAchTransferIdCancel = os
  .route({
    method: 'POST',
    path: '/ach_transfers/{ach_transfer_id}/cancel',
    summary: 'Cancel a pending ACH Transfer',
    description: 'Cancels an ACH Transfer in a pending_approval state.',
    successDescription: 'ACH Transfer',
  })
  .input(
    type({
      ach_transfer_id: type('string').describe(
        'The identifier of the pending ACH Transfer to cancel.',
      ),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
