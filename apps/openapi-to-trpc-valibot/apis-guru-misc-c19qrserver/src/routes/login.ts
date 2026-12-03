import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoginResponseSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
          source: v.picklist(['iOS', 'android', 'web']),
        }),
      ),
    )
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
