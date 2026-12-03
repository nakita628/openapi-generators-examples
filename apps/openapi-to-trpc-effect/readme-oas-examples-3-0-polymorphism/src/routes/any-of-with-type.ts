import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const anyOfWithTypeRouter = t.router({
  postAnyOfWithType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ event: Schema.optionalKey(Schema.Union([Schema.String, Schema.String])) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
