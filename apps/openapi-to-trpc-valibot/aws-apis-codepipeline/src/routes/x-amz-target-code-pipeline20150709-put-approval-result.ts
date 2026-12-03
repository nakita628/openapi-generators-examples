import { initTRPC, TRPCError } from '@trpc/server'
import { PutApprovalResultInputSchema, PutApprovalResultOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutApprovalResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutApprovalResult: t.procedure
    .input(PutApprovalResultInputSchema)
    .output(PutApprovalResultOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
