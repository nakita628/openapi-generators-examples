import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const verifyEmailRouter = t.router({
  putVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          user_token: Schema.String.annotate({
            description: 'User verification token',
            writeOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login: Schema.String,
          include: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
