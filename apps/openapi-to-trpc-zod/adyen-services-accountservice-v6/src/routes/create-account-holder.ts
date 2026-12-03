import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAccountHolderRequestSchema, CreateAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const createAccountHolderRouter = t.router({
  postCreateAccountHolder: t.procedure
    .input(CreateAccountHolderRequestSchema)
    .output(CreateAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
