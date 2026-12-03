import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchPaymentDeleteSchema,
  BatchPaymentSchema,
  BatchPaymentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BatchPaymentsRouter = t.router({
  getBatchPayments: t.procedure
    .input(v.partial(v.object({ where: v.string(), order: v.string() })))
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPayments: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        BatchPayments: v.optional(v.array(BatchPaymentSchema)),
      }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPayments: t.procedure
    .input(BatchPaymentDeleteSchema)
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentID: t.procedure
    .input(
      v.object({
        BatchPaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BatchPaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPaymentsBatchPaymentID: t.procedure
    .input(
      v.object({
        BatchPaymentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        Status: v.pipe(
          v.optional(v.string(), 'DELETED'),
          v.description('The status of the batch payment.'),
        ),
      }),
    )
    .output(BatchPaymentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      v.object({
        BatchPaymentID: v.pipe(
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
  putBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      v.object({
        BatchPaymentID: v.pipe(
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
