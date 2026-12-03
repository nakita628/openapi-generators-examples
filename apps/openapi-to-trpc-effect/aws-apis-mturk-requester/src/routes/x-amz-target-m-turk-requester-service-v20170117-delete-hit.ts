import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHITRequestSchema, DeleteHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117DeleteHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117DeleteHIT: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHITRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteHITResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
