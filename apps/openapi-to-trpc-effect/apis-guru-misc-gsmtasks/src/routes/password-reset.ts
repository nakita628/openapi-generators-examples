import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PasswordResetSchema } from '../components'

const t = initTRPC.create()

export const passwordResetRouter = t.router({
  postPasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PasswordResetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
