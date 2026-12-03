import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TagResultSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  postTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'es', 'ja', 'pt', 'zh']).pipe(
            Schema.withDecodingDefault(Effect.succeed('en')),
          ),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
