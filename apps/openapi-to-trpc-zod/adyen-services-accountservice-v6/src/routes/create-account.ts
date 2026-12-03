import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAccountRequestSchema, CreateAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const createAccountRouter = t.router({
  postCreateAccount: t.procedure
    .input(CreateAccountRequestSchema)
    .output(CreateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
