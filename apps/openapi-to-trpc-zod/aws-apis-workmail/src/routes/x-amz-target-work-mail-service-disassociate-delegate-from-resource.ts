import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateDelegateFromResourceRequestSchema,
  DisassociateDelegateFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDisassociateDelegateFromResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDisassociateDelegateFromResource: t.procedure
    .input(DisassociateDelegateFromResourceRequestSchema)
    .output(DisassociateDelegateFromResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
