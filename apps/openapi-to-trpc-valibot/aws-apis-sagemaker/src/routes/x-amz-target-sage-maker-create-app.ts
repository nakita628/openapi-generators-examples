import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAppRequestSchema, CreateAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAppRouter = t.router({
  postXAmzTargetSageMakerCreateApp: t.procedure
    .input(CreateAppRequestSchema)
    .output(CreateAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
