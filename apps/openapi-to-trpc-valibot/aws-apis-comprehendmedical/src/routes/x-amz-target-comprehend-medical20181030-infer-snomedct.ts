import { initTRPC, TRPCError } from '@trpc/server'
import { InferSNOMEDCTRequestSchema, InferSNOMEDCTResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferSNOMEDCTRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferSNOMEDCT: t.procedure
    .input(InferSNOMEDCTRequestSchema)
    .output(InferSNOMEDCTResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
