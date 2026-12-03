import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceTimelineSchema,
  InvoiceTransactionAllocationSchema,
  PlanEmbedSchema,
  ProductEmbedSchema,
  ProductLinkSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
} from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(InvoiceSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        expand: z.string().exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        body: InvoiceSchema,
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdAbandon: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdIssue: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        dueTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
          })
          .exactOptional(),
        issuedTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdItems: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(InvoiceItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdItems: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _embedded: z
          .array(z.union([ProductEmbedSchema, PlanEmbedSchema]))
          .min(1)
          .meta({
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          })
          .exactOptional(),
        _links: z
          .array(z.union([SelfLinkSchema, ProductLinkSchema]))
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: 'Invoice item created time.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: "Invoice item's description." })
          .exactOptional(),
        discountAmount: z
          .number()
          .meta({ description: 'Invoice item discount amount.', readOnly: true })
          .exactOptional(),
        periodEndTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time.' })
          .exactOptional(),
        periodNumber: z
          .int()
          .meta({ description: 'Invoice item subscription order period number.' })
          .exactOptional(),
        periodStartTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time.' })
          .exactOptional(),
        price: z
          .number()
          .meta({ description: "Invoice item's total price.", readOnly: true })
          .exactOptional(),
        productId: ResourceIdSchema.meta({ description: "The product's ID." }).exactOptional(),
        quantity: z.int().meta({ description: "Invoice item's quantity." }).exactOptional(),
        type: z.enum(['debit', 'credit']).meta({ description: "Invoice item's type." }),
        unitPrice: z.number().meta({ description: "Invoice item's price." }),
        updatedTime: ServerTimestampSchema.meta({
          description: 'Invoice item updated time.',
        }).exactOptional(),
      }),
    )
    .output(InvoiceItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdRecalculate: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdReissue: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        dueTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimeline: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(InvoiceTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdTimeline: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _links: z
          .array(SelfLinkSchema)
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        extraData: TimelineExtraDataSchema.exactOptional(),
        message: z
          .string()
          .meta({ description: 'The message that describes the message details.' })
          .exactOptional(),
        occurredTime: ServerTimestampSchema.meta({
          description: 'Timeline message time.',
          readOnly: true,
        }).exactOptional(),
        triggeredBy: z
          .enum(['rebilly', 'app', 'direct-api'])
          .meta({ description: 'Shows who or what triggered the Timeline event.', readOnly: true })
          .exactOptional(),
        type: z
          .enum([
            'timeline-comment-created',
            'invoice-created',
            'invoice-issued',
            'invoice-abandoned',
            'invoice-voided',
            'invoice-past-due',
            'invoice-paid',
            'invoice-partially-paid',
            'invoice-disputed',
            'invoice-refunded',
            'invoice-partially-refunded',
            'invoice-renewal-payment-declined',
            'email-message-sent',
            'coupon-applied',
            'transaction-approved',
            'transaction-abandoned',
            'transaction-canceled',
            'transaction-declined',
            'transaction-initiated',
            'transaction-refunded',
            'transaction-voided',
          ])
          .meta({ description: 'Timeline message type.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(InvoiceTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .output(InvoiceTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvoicesIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdTransaction: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        amount: z
          .number()
          .meta({
            description:
              "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
          })
          .exactOptional(),
        transactionId: z
          .string()
          .meta({ description: 'Transaction to be applied to the invoice.' }),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTransactionAllocations: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(InvoiceTransactionAllocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdVoid: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
