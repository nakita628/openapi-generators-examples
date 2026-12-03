import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const changePasswordRouter = t.router({
  postChangePassword: t.procedure
    .input(
      v.partial(
        v.object({
          old_password: v.pipe(
            v.string(),
            v.description('The old (current) password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter4'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
