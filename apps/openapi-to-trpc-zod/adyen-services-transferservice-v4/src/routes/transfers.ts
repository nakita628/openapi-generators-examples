import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmountSchema,
  ApproveTransfersRequestSchema,
  CancelTransfersRequestSchema,
  FindTransfersResponseSchema,
  ReturnTransferResponseSchema,
  TransferDataSchema,
  TransferInfoSchema,
  TransferSchema,
} from '../components'

const t = initTRPC.create()

export const transfersRouter = t.router({
  getTransfers: t.procedure
    .input(
      z.object({
        balancePlatform: z.string().exactOptional(),
        accountHolderId: z.string().exactOptional(),
        balanceAccountId: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        reference: z.string().exactOptional(),
        category: z
          .enum([
            'bank',
            'card',
            'grants',
            'interest',
            'internal',
            'issuedCard',
            'migration',
            'platformPayment',
            'topUp',
            'upgrade',
          ])
          .exactOptional(),
        createdSince: z.iso.datetime({ offset: true }),
        createdUntil: z.iso.datetime({ offset: true }),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(FindTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfers: t.procedure
    .input(TransferInfoSchema)
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfersApprove: t.procedure.input(ApproveTransfersRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTransfersCancel: t.procedure.input(CancelTransfersRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransfersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransferDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransfersTransferIdReturns: t.procedure
    .input(
      z.object({
        transferId: z.string(),
        amount: AmountSchema.meta({
          description: 'Contains information about the amount to be returned.',
        }),
        reference: z
          .string()
          .max(80)
          .meta({
            description:
              'Your internal reference for the return. If you don\'t provide this in the request, Adyen generates a unique reference. This reference is used in all communication with you about the instruction status.\n\nWe recommend using a unique value per instruction.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\n',
          })
          .exactOptional(),
      }),
    )
    .output(ReturnTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
