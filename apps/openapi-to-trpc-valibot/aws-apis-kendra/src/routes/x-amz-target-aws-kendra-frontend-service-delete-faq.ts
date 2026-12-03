import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFaqRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteFaqRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteFaq: t.procedure
    .input(DeleteFaqRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
