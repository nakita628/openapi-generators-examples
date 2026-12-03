import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailTokenSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheck: t.procedure
    .input(z.object({ token: EmailTokenSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
