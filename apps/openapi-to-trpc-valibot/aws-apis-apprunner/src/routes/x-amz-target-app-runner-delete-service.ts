import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteServiceRouter = t.router({
  postXAmzTargetAppRunnerDeleteService: t.procedure
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
