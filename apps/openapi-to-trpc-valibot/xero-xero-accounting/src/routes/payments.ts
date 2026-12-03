import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentsSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PaymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      v.partial(
        v.object({
          where: v.string(),
          order: v.string(),
          page: v.pipe(v.number(), v.integer()),
          pageSize: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPayments: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        pagination: v.optional(PaginationSchema),
        Warnings: v.optional(
          v.pipe(
            v.array(ValidationErrorSchema),
            v.description('Displays array of warning messages from the API'),
          ),
        ),
        Payments: v.optional(v.array(PaymentSchema)),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(PaymentSchema)
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentID: t.procedure
    .input(
      v.object({
        PaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentID: t.procedure
    .input(
      v.object({
        PaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        Status: v.pipe(
          v.optional(v.string(), 'DELETED'),
          v.description('The status of the payment.'),
        ),
      }),
    )
    .output(PaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentIDHistory: t.procedure
    .input(
      v.object({
        PaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentsPaymentIDHistory: t.procedure
    .input(
      v.object({
        PaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
