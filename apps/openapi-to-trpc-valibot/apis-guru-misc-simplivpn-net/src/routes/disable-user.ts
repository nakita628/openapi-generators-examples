import { initTRPC, TRPCError } from '@trpc/server'
import { DisableUserSchema } from '../components'

const t = initTRPC.create()

export const disableUserRouter = t.router({
  postDisableUser: t.procedure.input(DisableUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
