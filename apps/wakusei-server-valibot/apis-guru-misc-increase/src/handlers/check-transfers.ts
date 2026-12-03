import { os } from '@orpc/server'
import * as v from 'valibot'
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
            'Filter Check Transfers to those that originated from the specified Account.',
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
    v.object({
      check_transfer_id: v.pipe(v.string(), v.description('The identifier of the Check Transfer.')),
    }),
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
    v.object({
      check_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Transfer to approve.'),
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
    v.object({
      check_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the pending Check Transfer to cancel.'),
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
    v.object({
      check_transfer_id: v.pipe(v.string(), v.description('The identifier of the Check Transfer.')),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
