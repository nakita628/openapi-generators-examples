import { initTRPC, TRPCError } from '@trpc/server'
import {
  UnSuspendAccountHolderRequestSchema,
  UnSuspendAccountHolderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unSuspendAccountHolderRouter = t.router({
  postUnSuspendAccountHolder: t.procedure
    .input(UnSuspendAccountHolderRequestSchema)
    .output(UnSuspendAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
