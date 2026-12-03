import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const changepasswordRouter = t.router({
  postChangepassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ forgotten_password_token: Schema.String, password: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
