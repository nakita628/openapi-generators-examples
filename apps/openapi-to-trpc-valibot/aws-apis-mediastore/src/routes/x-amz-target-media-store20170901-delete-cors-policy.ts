import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCorsPolicyInputSchema, DeleteCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteCorsPolicy: t.procedure
    .input(DeleteCorsPolicyInputSchema)
    .output(DeleteCorsPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
