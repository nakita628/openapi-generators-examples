import { initTRPC, TRPCError } from '@trpc/server'
import { UserCreateRequestSchema, UserCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserCreate: t.procedure
    .input(UserCreateRequestSchema)
    .output(UserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
