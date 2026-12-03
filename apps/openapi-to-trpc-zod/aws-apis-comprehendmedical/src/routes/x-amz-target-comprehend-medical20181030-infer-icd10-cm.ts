import { initTRPC, TRPCError } from '@trpc/server'
import { InferICD10CMRequestSchema, InferICD10CMResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030InferICD10CMRouter = t.router({
  postXAmzTargetComprehendMedical20181030InferICD10CM: t.procedure
    .input(InferICD10CMRequestSchema)
    .output(InferICD10CMResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
