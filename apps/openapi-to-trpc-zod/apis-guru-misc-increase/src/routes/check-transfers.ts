import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckTransferListSchema,
  CheckTransferSchema,
  CreateACheckTransferParametersSchema,
} from '../components'

const t = initTRPC.create()

export const checkTransfersRouter = t.router({
  getCheckTransfers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckTransfers: t.procedure
    .input(CreateACheckTransferParametersSchema)
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckTransfersCheckTransferId: t.procedure
    .input(
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer.' }),
      }),
    )
    .output(CheckTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckTransfersCheckTransferIdApprove: t.procedure
    .input(
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer to approve.' }),
      }),
    )
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckTransfersCheckTransferIdCancel: t.procedure
    .input(
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Check Transfer to cancel.' }),
      }),
    )
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckTransfersCheckTransferIdStopPayment: t.procedure
    .input(
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer.' }),
      }),
    )
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
