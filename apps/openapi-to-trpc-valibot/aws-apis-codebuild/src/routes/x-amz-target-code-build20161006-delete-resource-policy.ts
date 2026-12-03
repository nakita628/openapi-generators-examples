import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourcePolicyInputSchema, DeleteResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteResourcePolicyRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteResourcePolicy: t.procedure
    .input(DeleteResourcePolicyInputSchema)
    .output(DeleteResourcePolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
