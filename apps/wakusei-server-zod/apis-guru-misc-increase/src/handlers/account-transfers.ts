import { os } from '@orpc/server'
import * as z from 'zod'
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
            'Filter Account Transfers to those that originated from the specified Account.',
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
    z.object({
      account_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the Account Transfer.' }),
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
    z.object({
      account_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the Account Transfer to approve.' }),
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
    z.object({
      account_transfer_id: z
        .string()
        .meta({ description: 'The identifier of the pending Account Transfer to cancel.' }),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
