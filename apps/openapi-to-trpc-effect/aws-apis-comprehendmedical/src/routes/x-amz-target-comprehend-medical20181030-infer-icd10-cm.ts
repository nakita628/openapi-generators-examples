import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InferICD10CMRequestSchema, InferICD10CMResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferICD10CMRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferICD10CM: t.procedure
    .input(Schema.toStandardSchemaV1(InferICD10CMRequestSchema))
    .output(Schema.toStandardSchemaV1(InferICD10CMResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
