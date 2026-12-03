import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDelegateToResourceRequestSchema,
  AssociateDelegateToResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssociateDelegateToResourceRouter = t.router({
  postXAmzTargetWorkMailServiceAssociateDelegateToResource: t.procedure
    .input(AssociateDelegateToResourceRequestSchema)
    .output(AssociateDelegateToResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
