import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const jsontoxmlRouter = t.router({
  postJsontoxml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{"foo":"bar"}'))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
