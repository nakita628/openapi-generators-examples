import { initTRPC, TRPCError } from '@trpc/server'
import { EnableUserSchema } from '../components'

const t = initTRPC.create()

export const usernameAvailableRouter = t.router({
  postUsernameAvailable: t.procedure.input(EnableUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
