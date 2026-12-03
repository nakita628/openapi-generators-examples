import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Payments: Schema.optionalKey(Schema.Array(PaymentSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayments: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentSchema))
    .output(Schema.toStandardSchemaV1(PaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PaymentID: Schema.String.check(Schema.isUUID()),
          Status: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('DELETED')),
          ).annotate({ description: 'The status of the payment.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsPaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentsPaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PaymentID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
