import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.Literals(['global', 'local', 'others'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
