import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetHITRequestSchema, GetHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetHIT: t.procedure
    .input(Schema.toStandardSchemaV1(GetHITRequestSchema))
    .output(Schema.toStandardSchemaV1(GetHITResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
