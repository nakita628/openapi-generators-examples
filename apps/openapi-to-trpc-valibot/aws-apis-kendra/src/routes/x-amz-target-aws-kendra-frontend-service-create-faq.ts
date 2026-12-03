import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFaqRequestSchema, CreateFaqResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateFaqRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateFaq: t.procedure
    .input(CreateFaqRequestSchema)
    .output(CreateFaqResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
