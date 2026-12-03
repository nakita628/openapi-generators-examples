import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ImageDescriptionSchema } from '../components'

const t = initTRPC.create()

export const describeRouter = t.router({
  postDescribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxCandidates: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
            Schema.withDecodingDefault(Effect.succeed('en')),
          ),
          descriptionExclude: Schema.optionalKey(
            Schema.Array(Schema.Literals(['Celebrities', 'Landmarks'])),
          ),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageDescriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
