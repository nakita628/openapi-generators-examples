import { initTRPC, TRPCError } from '@trpc/server'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnything: t.procedure.output(TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
