import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWorkerBlockRequestSchema, CreateWorkerBlockResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkerBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWorkerBlockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
