import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountTransferListSchema,
  AccountTransferSchema,
  CreateAnAccountTransferParametersSchema,
} from '../components'

const t = initTRPC.create()

export const accountTransfersRouter = t.router({
  getAccountTransfers: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTransfers: t.procedure
    .input(CreateAnAccountTransferParametersSchema)
    .output(AccountTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTransfersAccountTransferId: t.procedure
    .input(
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Account Transfer.' }),
      }),
    )
    .output(AccountTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTransfersAccountTransferIdApprove: t.procedure
    .input(
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Account Transfer to approve.' }),
      }),
    )
    .output(AccountTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTransfersAccountTransferIdCancel: t.procedure
    .input(
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Account Transfer to cancel.' }),
      }),
    )
    .output(AccountTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
