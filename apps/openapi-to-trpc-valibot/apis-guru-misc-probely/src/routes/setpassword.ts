import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmailTokenSchema, PasswordSchema } from '../components'

const t = initTRPC.create()

export const setpasswordRouter = t.router({
  postSetpassword: t.procedure
    .input(
      v.object({
        confpassword: v.intersect([
          v.pipe(v.any(), v.description('New user password (confirmation)')),
          PasswordSchema,
        ]),
        password: v.intersect([
          v.pipe(v.any(), v.description('New user password')),
          PasswordSchema,
        ]),
        token: EmailTokenSchema,
      }),
    )
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
