import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotifyWorkersRequestSchema, NotifyWorkersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117NotifyWorkersRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyWorkersRequestSchema))
    .output(Schema.toStandardSchemaV1(NotifyWorkersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
