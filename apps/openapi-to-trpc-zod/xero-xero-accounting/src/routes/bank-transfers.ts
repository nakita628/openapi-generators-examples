import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  BankTransferDeleteSchema,
  BankTransfersSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BankTransfersRouter = t.router({
  getBankTransfers: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(BankTransfersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfers: t.procedure
    .input(BankTransfersSchema)
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfers: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        BankTransfers: z.array(BankTransferDeleteSchema).exactOptional(),
      }),
    )
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferID: t.procedure
    .input(z.object({ BankTransferID: z.uuid() }))
    .output(BankTransfersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferID: t.procedure
    .input(
      z.object({
        BankTransferID: z.uuid(),
        Status: z
          .string()
          .default('DELETED')
          .meta({ description: 'The status of the bank transfer.' }),
      }),
    )
    .output(BankTransfersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachments: t.procedure
    .input(z.object({ BankTransferID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ BankTransferID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransferID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDHistory: t.procedure
    .input(z.object({ BankTransferID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDHistory: t.procedure
    .input(
      z.object({
        BankTransferID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
