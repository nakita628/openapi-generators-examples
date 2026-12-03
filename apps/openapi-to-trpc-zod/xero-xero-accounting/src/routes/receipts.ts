import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ReceiptSchema,
  ReceiptsSchema,
} from '../components'

const t = initTRPC.create()

export const ReceiptsRouter = t.router({
  getReceipts: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z.int().exactOptional(),
      }),
    )
    .output(ReceiptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceipts: t.procedure
    .input(
      z.object({
        unitdp: z.int().exactOptional(),
        Receipts: z.array(ReceiptSchema).exactOptional(),
      }),
    )
    .output(ReceiptsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptID: t.procedure
    .input(z.object({ ReceiptID: z.uuid(), unitdp: z.int().exactOptional() }))
    .output(ReceiptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptID: t.procedure
    .input(
      z.object({
        ReceiptID: z.uuid(),
        unitdp: z.int().exactOptional(),
        Receipts: z.array(ReceiptSchema).exactOptional(),
      }),
    )
    .output(ReceiptsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachments: t.procedure
    .input(z.object({ ReceiptID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ ReceiptID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(z.object({ ReceiptID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDHistory: t.procedure
    .input(z.object({ ReceiptID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDHistory: t.procedure
    .input(
      z.object({
        ReceiptID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
