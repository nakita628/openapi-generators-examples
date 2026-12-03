import { initTRPC, TRPCError } from '@trpc/server'
import { PutJobSuccessResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutJobSuccessResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutJobSuccessResult: t.procedure
    .input(PutJobSuccessResultInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
