import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CurrencyCodeSchema,
  ResourceCustomFieldsSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineExtraDataSchema,
  TransactionQuerySchema,
  TransactionRequestSchema,
  TransactionSchema,
  TransactionTimelineSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(z.object({ expand: z.string().exactOptional(), body: TransactionRequestSchema }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        expand: z.string().exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        customFields: ResourceCustomFieldsSchema.exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdQuery: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(TransactionQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdRefund: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        amount: z.number().meta({ description: 'Refund amount.' }),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimeline: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(TransactionTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdTimeline: t.procedure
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
          .meta({
            description: 'Shows who or what triggered the Timeline message.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum([
            'amount-adjusted',
            'blocklist-matched',
            'bump-offer-accepted',
            'bump-offer-presented',
            'bump-offer-rejected',
            'customer-redirected-offsite',
            'customer-returned',
            'dcc-offer-accepted',
            'dcc-offer-forced',
            'dcc-offer-presented',
            'dcc-offer-rejected',
            'dispute-changed',
            'dispute-created',
            'dispute-forfeited',
            'dispute-lost',
            'dispute-responded',
            'dispute-won',
            'gateway-connection-failed',
            'gateway-connection-timed-out',
            'gateway-response-received',
            'risk-score-changed',
            'timeline-comment-created',
            'transaction-abandoned',
            'transaction-amount-discrepancy-found',
            'transaction-approved',
            'transaction-canceled',
            'transaction-capture-delayed',
            'transaction-captured',
            'transaction-declined',
            'transaction-discrepancy-found',
            'transaction-initiated',
            'transaction-reconciled',
            'transaction-refunded',
            'transaction-retried',
            'transaction-rules-processed',
            'transaction-scheduled-time-changed',
            'transaction-timeout-resolved',
            'transaction-voided',
            'transaction-waiting-gateway',
            'transaction-queried',
            'transaction-updated',
          ])
          .meta({ description: 'Timeline message type.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(TransactionTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimelineMessageId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    )
    .output(TransactionTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsIdTimelineMessageId: t.procedure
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
  postTransactionsIdUpdate: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        amount: z.number().meta({ description: 'The transaction amount.' }).exactOptional(),
        currency: CurrencyCodeSchema.meta({
          description: 'The transaction currency.',
        }).exactOptional(),
        result: z
          .enum(['abandoned', 'approved', 'canceled', 'declined'])
          .meta({ description: 'Transaction result.' }),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
