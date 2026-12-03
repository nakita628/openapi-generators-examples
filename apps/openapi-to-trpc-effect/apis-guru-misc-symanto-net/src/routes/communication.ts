import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PostRequestSchema, PredictionResultsSchema } from '../components'

const t = initTRPC.create()

export const communicationRouter = t.router({
  postCommunication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: PostRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PredictionResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
