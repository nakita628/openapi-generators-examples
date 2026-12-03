import { os } from '@orpc/server'
import * as v from 'valibot'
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
            'Filter ACH Transfers to those that originated from the specified Account.',
          ),
        ),
      ),
      external_account_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter ACH Transfers to those made to the specified External Account.'),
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
  .input(
    v.object({
      ach_transfer_id: v.pipe(v.string(), v.description('The identifier of the ACH Transfer.')),
    }),
  )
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
    v.object({
      ach_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the ACH Transfer to approve.'),
      ),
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
    v.object({
      ach_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the pending ACH Transfer to cancel.'),
      ),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
