import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(InvoiceSchema))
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
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: InvoiceSchema,
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdAbandon: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdIssue: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        dueTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
            ),
          ),
        ),
        issuedTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
          ),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdItems: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdItems: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([ProductEmbedSchema, PlanEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema, ProductLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Invoice item created time.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description("Invoice item's description."))),
        discountAmount: v.optional(
          v.pipe(
            v.number(),
            v.description('Invoice item discount amount.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        periodEndTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End time.'),
          ),
        ),
        periodNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Invoice item subscription order period number.'),
          ),
        ),
        periodStartTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start time.'),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description("Invoice item's total price."),
            v.metadata({ readOnly: true }),
          ),
        ),
        productId: v.optional(v.pipe(ResourceIdSchema, v.description("The product's ID."))),
        quantity: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Invoice item's quantity.")),
        ),
        type: v.pipe(v.picklist(['debit', 'credit']), v.description("Invoice item's type.")),
        unitPrice: v.pipe(v.number(), v.description("Invoice item's price.")),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Invoice item updated time.')),
        ),
      }),
    )
    .output(InvoiceItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdRecalculate: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdReissue: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        dueTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Invoice due time. Will be set as current date-time if `null` or omitted.',
            ),
          ),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimeline: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        filter: v.optional(v.string()),
        sort: v.optional(v.array(v.string())),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdTimeline: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('Timeline message time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline event.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Timeline message type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InvoiceTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(InvoiceTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvoicesIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdTransaction: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
            ),
          ),
        ),
        transactionId: v.pipe(
          v.string(),
          v.description('Transaction to be applied to the invoice.'),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesIdTransactionAllocations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(v.array(InvoiceTransactionAllocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesIdVoid: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
