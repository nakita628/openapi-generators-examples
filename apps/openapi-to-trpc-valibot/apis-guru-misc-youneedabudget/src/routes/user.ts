import { initTRPC, TRPCError } from '@trpc/server'
import { UserResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
