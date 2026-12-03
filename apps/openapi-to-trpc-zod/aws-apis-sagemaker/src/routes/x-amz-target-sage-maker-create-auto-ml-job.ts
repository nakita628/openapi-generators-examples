import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAutoMLJobRequestSchema, CreateAutoMLJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerCreateAutoMLJob: t.procedure
    .input(CreateAutoMLJobRequestSchema)
    .output(CreateAutoMLJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
