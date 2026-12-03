import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHITRequestSchema, CreateHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117CreateHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117CreateHIT: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHITRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHITResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
