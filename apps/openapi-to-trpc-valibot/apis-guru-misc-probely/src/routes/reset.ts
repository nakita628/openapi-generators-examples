import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsernameSchema } from '../components'

const t = initTRPC.create()

export const resetRouter = t.router({
  postReset: t.procedure
    .input(v.object({ email: UsernameSchema }))
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
