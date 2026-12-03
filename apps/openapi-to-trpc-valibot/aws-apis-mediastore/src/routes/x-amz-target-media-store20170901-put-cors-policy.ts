import { initTRPC, TRPCError } from '@trpc/server'
import { PutCorsPolicyInputSchema, PutCorsPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutCorsPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutCorsPolicy: t.procedure
    .input(PutCorsPolicyInputSchema)
    .output(PutCorsPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
