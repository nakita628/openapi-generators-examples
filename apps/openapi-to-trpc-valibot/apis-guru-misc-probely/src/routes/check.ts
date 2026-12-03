import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmailTokenSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheck: t.procedure
    .input(v.object({ token: EmailTokenSchema }))
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
