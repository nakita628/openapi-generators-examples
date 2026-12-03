import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourcePolicyInputSchema, GetResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006GetResourcePolicyRouter = t.router({
  postXAmzTargetCodeBuild20161006GetResourcePolicy: t.procedure
    .input(GetResourcePolicyInputSchema)
    .output(GetResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
