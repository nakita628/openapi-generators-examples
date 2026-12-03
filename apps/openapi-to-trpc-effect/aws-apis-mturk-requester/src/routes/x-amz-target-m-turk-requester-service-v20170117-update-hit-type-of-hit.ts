import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateHITTypeOfHITRequestSchema, UpdateHITTypeOfHITResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHITRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateHITTypeOfHIT: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateHITTypeOfHITRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateHITTypeOfHITResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
