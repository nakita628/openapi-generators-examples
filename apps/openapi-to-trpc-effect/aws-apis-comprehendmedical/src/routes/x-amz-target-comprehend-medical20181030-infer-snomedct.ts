import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InferSNOMEDCTRequestSchema, InferSNOMEDCTResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferSNOMEDCTRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferSNOMEDCT: t.procedure
    .input(Schema.toStandardSchemaV1(InferSNOMEDCTRequestSchema))
    .output(Schema.toStandardSchemaV1(InferSNOMEDCTResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
