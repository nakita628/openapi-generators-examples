import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateHITWithHITTypeRequestSchema,
  CreateHITWithHITTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITTypeRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHITWithHITTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHITWithHITTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
