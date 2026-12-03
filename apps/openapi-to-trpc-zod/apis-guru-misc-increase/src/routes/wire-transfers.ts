import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAWireTransferParametersSchema,
  WireTransferListSchema,
  WireTransferSchema,
} from '../components'

const t = initTRPC.create()

export const wireTransfersRouter = t.router({
  getWireTransfers: t.procedure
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
            description: 'Filter Wire Transfers to those belonging to the specified Account.',
          })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfers: t.procedure
    .input(CreateAWireTransferParametersSchema)
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireTransfersWireTransferId: t.procedure
    .input(
      z.object({
        wire_transfer_id: z.string().meta({ description: 'The identifier of the Wire Transfer.' }),
      }),
    )
    .output(WireTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfersWireTransferIdApprove: t.procedure
    .input(
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Wire Transfer to approve.' }),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireTransfersWireTransferIdCancel: t.procedure
    .input(
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Wire Transfer to cancel.' }),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
