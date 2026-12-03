import { initTRPC, TRPCError } from '@trpc/server'
import { PutJobFailureResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutJobFailureResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutJobFailureResult: t.procedure
    .input(PutJobFailureResultInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
