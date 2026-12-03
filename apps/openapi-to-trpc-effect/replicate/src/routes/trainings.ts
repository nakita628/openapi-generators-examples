import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SchemasTrainingResponseSchema } from '../components'

const t = initTRPC.create()

export const trainingsRouter = t.router({
  getTrainings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL to the next page of results',
            }),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL to the previous page of results',
            }),
          ),
          results: Schema.optionalKey(Schema.Array(SchemasTrainingResponseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrainingsTrainingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ training_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SchemasTrainingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrainingsTrainingIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ training_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SchemasTrainingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
