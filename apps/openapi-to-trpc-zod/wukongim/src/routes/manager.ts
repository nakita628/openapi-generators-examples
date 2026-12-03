import { initTRPC, TRPCError } from '@trpc/server'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../components'

const t = initTRPC.create()

export const managerRouter = t.router({
  postManagerLogin: t.procedure
    .input(ManagerLoginRequestSchema)
    .output(ManagerLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
