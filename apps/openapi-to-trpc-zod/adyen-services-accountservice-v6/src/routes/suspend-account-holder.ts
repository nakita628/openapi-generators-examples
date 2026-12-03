import { initTRPC, TRPCError } from '@trpc/server'
import {
  SuspendAccountHolderRequestSchema,
  SuspendAccountHolderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const suspendAccountHolderRouter = t.router({
  postSuspendAccountHolder: t.procedure
    .input(SuspendAccountHolderRequestSchema)
    .output(SuspendAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
