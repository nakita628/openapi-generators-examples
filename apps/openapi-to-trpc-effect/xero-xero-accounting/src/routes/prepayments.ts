import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PrepaymentsSchema,
} from '../components'

const t = initTRPC.create()

export const PrepaymentsRouter = t.router({
  getPrepayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          InvoiceNumbers: Schema.optionalKey(Schema.Array(Schema.String)),
          References: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrepaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrepaymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDAllocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PrepaymentID: Schema.String.check(Schema.isUUID()),
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          Allocations: Schema.optionalKey(Schema.Array(AllocationSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrepaymentsPrepaymentIDAllocationsAllocationID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PrepaymentID: Schema.String.check(Schema.isUUID()),
          AllocationID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PrepaymentID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
