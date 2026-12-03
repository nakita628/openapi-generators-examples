import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogout: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.Boolean),
          message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
