import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHITTypeRequestSchema, CreateHITTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITType: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHITTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHITTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
