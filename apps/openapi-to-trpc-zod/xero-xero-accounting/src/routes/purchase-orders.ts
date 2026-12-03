import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PurchaseOrdersRouter = t.router({
  getPurchaseOrders: t.procedure
    .input(
      z.object({
        Status: z.enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']).exactOptional(),
        DateFrom: z.string().exactOptional(),
        DateTo: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrders: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrders: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDPdf: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderID: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid() }))
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderID: t.procedure
    .input(
      z.object({
        PurchaseOrderID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
      }),
    )
    .output(PurchaseOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderNumber: t.procedure
    .input(z.object({ PurchaseOrderNumber: z.string() }))
    .output(PurchaseOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(
      z.object({
        PurchaseOrderID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachments: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
