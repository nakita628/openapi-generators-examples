import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oneOfWithTypeRouter = t.router({
  postOneOfWithType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(
            Schema.Union([
              Schema.Unknown.annotate({ description: 'oneof one' }),
              Schema.Unknown.annotate({ description: 'oneof two' }),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
