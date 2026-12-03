import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteApplicationsRequestSchema, DeleteApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DeleteApplicationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DeleteApplications: t.procedure
    .input(DeleteApplicationsRequestSchema)
    .output(DeleteApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
