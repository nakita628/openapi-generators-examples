import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateAWireTransferParametersSchema,
  WireTransferListSchema,
  WireTransferSchema,
} from '../components'

export const getWireTransfers = os
  .route({
    method: 'GET',
    path: '/wire_transfers',
    summary: 'List Wire Transfers',
    successDescription: 'Wire Transfer List',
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
        .meta({ description: 'Filter Wire Transfers to those belonging to the specified Account.' })
        .exactOptional(),
      external_account_id: z
        .string()
        .meta({
          description: 'Filter Wire Transfers to those made to the specified External Account.',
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
  .output(WireTransferListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWireTransfers = os
  .route({
    method: 'POST',
    path: '/wire_transfers',
    summary: 'Create a Wire Transfer',
    successDescription: 'Wire Transfer',
  })
  .input(CreateAWireTransferParametersSchema)
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWireTransfersWireTransferId = os
  .route({
    method: 'GET',
    path: '/wire_transfers/{wire_transfer_id}',
    summary: 'Retrieve a Wire Transfer',
    successDescription: 'Wire Transfer',
  })
  .input(
    z.object({
      wire_transfer_id: z.string().meta({ description: 'The identifier of the Wire Transfer.' }),
    }),
  )
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWireTransfersWireTransferIdApprove = os
  .route({
    method: 'POST',
    path: '/wire_transfers/{wire_transfer_id}/approve',
    summary: 'Approve a Wire Transfer',
    successDescription: 'Wire Transfer',
  })
  .input(
    z.object({
      wire_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the Wire Transfer to approve.' }),
    }),
  )
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWireTransfersWireTransferIdCancel = os
  .route({
    method: 'POST',
    path: '/wire_transfers/{wire_transfer_id}/cancel',
    summary: 'Cancel a pending Wire Transfer',
    successDescription: 'Wire Transfer',
  })
  .input(
    z.object({
      wire_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the pending Wire Transfer to cancel.' }),
    }),
  )
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
