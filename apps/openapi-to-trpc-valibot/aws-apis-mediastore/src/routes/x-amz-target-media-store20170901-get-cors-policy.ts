import { initTRPC, TRPCError } from '@trpc/server'
import { GetCorsPolicyInputSchema, GetCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetCorsPolicy: t.procedure
    .input(GetCorsPolicyInputSchema)
    .output(GetCorsPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
