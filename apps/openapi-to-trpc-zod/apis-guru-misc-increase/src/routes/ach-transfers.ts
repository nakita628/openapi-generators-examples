import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AchTransferListSchema,
  AchTransferSchema,
  CreateAnAchTransferParametersSchema,
} from '../components'

const t = initTRPC.create()

export const achTransfersRouter = t.router({
  getAchTransfers: t.procedure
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
              'Filter ACH Transfers to those that originated from the specified Account.',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAchTransfers: t.procedure
    .input(CreateAnAchTransferParametersSchema)
    .output(AchTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAchTransfersAchTransferId: t.procedure
    .input(
      z.object({
        ach_transfer_id: z.string().meta({ description: 'The identifier of the ACH Transfer.' }),
      }),
    )
    .output(AchTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAchTransfersAchTransferIdApprove: t.procedure
    .input(
      z.object({
        ach_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the ACH Transfer to approve.' }),
      }),
    )
    .output(AchTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAchTransfersAchTransferIdCancel: t.procedure
    .input(
      z.object({
        ach_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending ACH Transfer to cancel.' }),
      }),
    )
    .output(AchTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
