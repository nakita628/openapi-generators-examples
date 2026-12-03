import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsernameSchema } from '../components'

const t = initTRPC.create()

export const resetRouter = t.router({
  postReset: t.procedure
    .input(z.object({ email: UsernameSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
