import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      account_id: z
        .string()
        .meta({
          description:
            'Filter Check Transfers to those that originated from the specified Account.',
        })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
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
    z.object({
      check_transfer_id: z.string().meta({ description: 'The identifier of the Check Transfer.' }),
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
    z.object({
      check_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the Check Transfer to approve.' }),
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
    z.object({
      check_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the pending Check Transfer to cancel.' }),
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
    z.object({
      check_transfer_id: z.string().meta({ description: 'The identifier of the Check Transfer.' }),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
