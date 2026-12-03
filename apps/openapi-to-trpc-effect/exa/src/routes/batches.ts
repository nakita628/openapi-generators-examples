import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchListSchema,
  BatchSchema,
  CreateBatchRequestSchema,
  DeletedBatchSchema,
} from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
            }),
          status: Schema.optionalKey(
            Schema.Literal('completed').annotate({
              description:
                'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatches: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBatchesIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Batch ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
