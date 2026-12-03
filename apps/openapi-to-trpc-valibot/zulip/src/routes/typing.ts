import { initTRPC, TRPCError } from '@trpc/server'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const typingRouter = t.router({
  postTyping: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
