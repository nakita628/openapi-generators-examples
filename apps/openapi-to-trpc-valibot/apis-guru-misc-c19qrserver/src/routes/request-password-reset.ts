import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestPasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('The user whose password you want to reset'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
        }),
      ),
    )
    .output(RequestPasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
