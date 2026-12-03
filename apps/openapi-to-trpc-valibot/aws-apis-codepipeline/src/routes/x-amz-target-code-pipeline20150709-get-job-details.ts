import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobDetailsInputSchema, GetJobDetailsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetJobDetailsRouter = t.router({
  postXAmzTargetCodePipeline20150709GetJobDetails: t.procedure
    .input(GetJobDetailsInputSchema)
    .output(GetJobDetailsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
