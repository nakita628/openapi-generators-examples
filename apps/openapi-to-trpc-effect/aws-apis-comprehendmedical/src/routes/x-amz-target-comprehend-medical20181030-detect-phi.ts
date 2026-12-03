import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectPHIRequestSchema, DetectPHIResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectPHIRouter = t.router({
  postXAmzTargetComprehendMedical20181030DetectPHI: t.procedure
    .input(Schema.toStandardSchemaV1(DetectPHIRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectPHIResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
