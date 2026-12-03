import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { APIRequestSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [50] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(APIRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
