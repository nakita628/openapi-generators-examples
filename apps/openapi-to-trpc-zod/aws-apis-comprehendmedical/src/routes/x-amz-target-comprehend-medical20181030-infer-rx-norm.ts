import { initTRPC, TRPCError } from '@trpc/server'
import { InferRxNormRequestSchema, InferRxNormResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferRxNormRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferRxNorm: t.procedure
    .input(InferRxNormRequestSchema)
    .output(InferRxNormResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
