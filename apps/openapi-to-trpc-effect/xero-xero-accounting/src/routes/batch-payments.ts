import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          BatchPayments: Schema.optionalKey(Schema.Array(BatchPaymentSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPayments: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPaymentDeleteSchema))
    .output(Schema.toStandardSchemaV1(BatchPaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchPaymentsBatchPaymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BatchPaymentID: Schema.String.check(Schema.isUUID()),
          Status: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('DELETED')),
          ).annotate({ description: 'The status of the batch payment.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchPaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBatchPaymentsBatchPaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BatchPaymentID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
