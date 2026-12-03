import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const verifyPasswordChangeRouter = t.router({
  postVerifyPasswordChange: t.procedure
    .input(
      v.partial(
        v.object({
          guid: v.pipe(
            v.string(),
            v.description('The password reset code'),
            v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('The new password'),
            v.metadata({ examples: ['hunter3'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
