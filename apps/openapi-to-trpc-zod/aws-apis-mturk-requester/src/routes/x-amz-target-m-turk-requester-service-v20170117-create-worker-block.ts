import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkerBlockRequestSchema, CreateWorkerBlockResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock: t.procedure
    .input(CreateWorkerBlockRequestSchema)
    .output(CreateWorkerBlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
