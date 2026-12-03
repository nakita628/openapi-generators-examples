import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  BankTransactionSchema,
  BankTransactionsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const BankTransactionsRouter = t.router({
  getBankTransactions: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        unitdp: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        References: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BankTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactions: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactions: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionID: t.procedure
    .input(z.object({ BankTransactionID: z.uuid(), unitdp: z.int().exactOptional() }))
    .output(BankTransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactionsBankTransactionID: t.procedure
    .input(
      z.object({
        BankTransactionID: z.uuid(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        BankTransactions: z.array(BankTransactionSchema).exactOptional(),
      }),
    )
    .output(BankTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachments: t.procedure
    .input(z.object({ BankTransactionID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ BankTransactionID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransactionsBankTransactionIDAttachmentsFileName: t.procedure
    .input(z.object({ BankTransactionID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransactionsBankTransactionIDHistory: t.procedure
    .input(z.object({ BankTransactionID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransactionsBankTransactionIDHistory: t.procedure
    .input(
      z.object({
        BankTransactionID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
