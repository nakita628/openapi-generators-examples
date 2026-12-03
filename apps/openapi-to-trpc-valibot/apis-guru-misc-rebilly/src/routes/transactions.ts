import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.string(),
          q: v.string(),
          sort: v.array(v.string()),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactions: t.procedure
    .input(v.object({ expand: v.optional(v.string()), body: TransactionRequestSchema }))
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        customFields: v.optional(ResourceCustomFieldsSchema),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdQuery: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(TransactionQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdRefund: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.pipe(v.number(), v.description('Refund amount.')),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimeline: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        filter: v.optional(v.string()),
      }),
    )
    .output(v.array(TransactionTimelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdTimeline: t.procedure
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
            v.description('Shows who or what triggered the Timeline message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Timeline message type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(TransactionTimelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(TransactionTimelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsIdTimelineMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdUpdate: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.optional(v.pipe(v.number(), v.description('The transaction amount.'))),
        currency: v.optional(
          v.pipe(CurrencyCodeSchema, v.description('The transaction currency.')),
        ),
        result: v.pipe(
          v.picklist(['abandoned', 'approved', 'canceled', 'declined']),
          v.description('Transaction result.'),
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
