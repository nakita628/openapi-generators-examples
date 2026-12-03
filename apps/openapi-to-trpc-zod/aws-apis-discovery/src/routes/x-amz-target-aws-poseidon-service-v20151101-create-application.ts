import { initTRPC, TRPCError } from '@trpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101CreateApplicationRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101CreateApplication: t.procedure
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
