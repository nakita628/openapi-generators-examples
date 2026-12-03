import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
