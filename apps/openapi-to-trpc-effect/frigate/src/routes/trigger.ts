import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TriggerTypeSchema } from '../components'

const t = initTRPC.create()

export const triggerRouter = t.router({
  postTriggerEmbedding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          name: Schema.String,
          type: TriggerTypeSchema,
          data: Schema.String,
          threshold: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTriggerEmbeddingCameraNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.String,
          name: Schema.String,
          type: TriggerTypeSchema,
          data: Schema.String,
          threshold: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0.5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTriggerEmbeddingCameraNameName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
