import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTaskRequestSchema, DeleteTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteTaskRouter = t.router({
  postXAmzTargetFmrsServiceDeleteTask: t.procedure
    .input(DeleteTaskRequestSchema)
    .output(DeleteTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
