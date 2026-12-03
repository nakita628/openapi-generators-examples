import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateMacSecKeyRequestSchema,
  DisassociateMacSecKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDisassociateMacSecKeyRouter = t.router({
  postXAmzTargetOvertureServiceDisassociateMacSecKey: t.procedure
    .input(DisassociateMacSecKeyRequestSchema)
    .output(DisassociateMacSecKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
