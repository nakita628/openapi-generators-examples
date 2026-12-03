import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DataSetListSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(Schema.toStandardSchemaV1(DataSetListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDatasetVersionFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ dataset: Schema.String, version: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetVersionRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          dataset: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('oa_citations'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(Schema.Record(Schema.String, Schema.Struct({})))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
