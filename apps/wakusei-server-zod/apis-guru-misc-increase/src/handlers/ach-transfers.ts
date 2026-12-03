import { os } from '@orpc/server'
import * as z from 'zod'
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
          description: 'Filter ACH Transfers to those that originated from the specified Account.',
        })
        .exactOptional(),
      external_account_id: z
        .string()
        .meta({
          description: 'Filter ACH Transfers to those made to the specified External Account.',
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
    z.object({
      ach_transfer_id: z.string().meta({ description: 'The identifier of the ACH Transfer.' }),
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
    z.object({
      ach_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the ACH Transfer to approve.' }),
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
    z.object({
      ach_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the pending ACH Transfer to cancel.' }),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
