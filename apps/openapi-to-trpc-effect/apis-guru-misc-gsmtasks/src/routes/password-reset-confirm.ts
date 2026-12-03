import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PasswordResetConfirmSchema } from '../components'

const t = initTRPC.create()

export const passwordResetConfirmRouter = t.router({
  postPasswordResetConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          new_password1: Schema.String,
          new_password2: Schema.String,
          token: Schema.String,
          uidb64: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordResetConfirmSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
