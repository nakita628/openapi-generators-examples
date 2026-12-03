import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTaskRequestSchema, CreateTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateTaskRouter = t.router({
  postXAmzTargetFmrsServiceCreateTask: t.procedure
    .input(CreateTaskRequestSchema)
    .output(CreateTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
