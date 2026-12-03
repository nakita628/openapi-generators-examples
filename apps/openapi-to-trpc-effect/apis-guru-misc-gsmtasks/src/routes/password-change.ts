import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PasswordChangeSchema } from '../components'

const t = initTRPC.create()

export const passwordChangeRouter = t.router({
  postPasswordChange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          new_password1: Schema.String,
          new_password2: Schema.String,
          old_password: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
