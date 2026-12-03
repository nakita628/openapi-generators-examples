import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InferRxNormRequestSchema, InferRxNormResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferRxNormRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferRxNorm: t.procedure
    .input(Schema.toStandardSchemaV1(InferRxNormRequestSchema))
    .output(Schema.toStandardSchemaV1(InferRxNormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
