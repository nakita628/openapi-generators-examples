import { initTRPC, TRPCError } from '@trpc/server'
import { NotifyWorkersRequestSchema, NotifyWorkersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117NotifyWorkersRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers: t.procedure
    .input(NotifyWorkersRequestSchema)
    .output(NotifyWorkersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
