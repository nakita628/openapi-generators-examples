import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexSchema,
  IndexesListSchema,
  PodTypeSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure.output(Schema.toStandardSchemaV1(IndexesListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexes: t.procedure.input(Schema.toStandardSchemaV1(IndexDefinitionSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema })))
    .output(Schema.toStandardSchemaV1(IndexSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexName: IndexNameSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: IndexNameSchema,
          pod_type: Schema.optionalKey(PodTypeSchema),
          replicas: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The desired number of replicas for the index.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
