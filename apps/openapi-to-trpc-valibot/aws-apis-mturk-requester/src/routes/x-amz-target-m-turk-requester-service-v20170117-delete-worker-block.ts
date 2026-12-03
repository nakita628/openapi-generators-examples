import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWorkerBlockRequestSchema, DeleteWorkerBlockResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock: t.procedure
    .input(DeleteWorkerBlockRequestSchema)
    .output(DeleteWorkerBlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
