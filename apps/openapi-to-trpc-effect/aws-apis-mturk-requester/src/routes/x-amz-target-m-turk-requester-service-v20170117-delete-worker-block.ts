import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWorkerBlockRequestSchema, DeleteWorkerBlockResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlockRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteWorkerBlock: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWorkerBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkerBlockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
