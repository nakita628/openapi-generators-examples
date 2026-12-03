import { initTRPC, TRPCError } from '@trpc/server'
import { CreateImageRequestSchema, CreateImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateImageRouter = t.router({
  postXAmzTargetSageMakerCreateImage: t.procedure
    .input(CreateImageRequestSchema)
    .output(CreateImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
