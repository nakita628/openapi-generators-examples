import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAccountHolderStatusResponseSchema,
  UpdateAccountHolderStateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const updateAccountHolderStateRouter = t.router({
  postUpdateAccountHolderState: t.procedure
    .input(UpdateAccountHolderStateRequestSchema)
    .output(GetAccountHolderStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
