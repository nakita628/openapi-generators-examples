import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101UpdateApplicationRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101UpdateApplication: t.procedure
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
