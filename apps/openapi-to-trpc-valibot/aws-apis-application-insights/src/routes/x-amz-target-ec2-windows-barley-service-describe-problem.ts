import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProblemRequestSchema, DescribeProblemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeProblemRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblem: t.procedure
    .input(DescribeProblemRequestSchema)
    .output(DescribeProblemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
