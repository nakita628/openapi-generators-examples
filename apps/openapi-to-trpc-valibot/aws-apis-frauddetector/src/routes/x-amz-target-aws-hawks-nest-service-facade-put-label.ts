import { initTRPC, TRPCError } from '@trpc/server'
import { PutLabelRequestSchema, PutLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutLabel: t.procedure
    .input(PutLabelRequestSchema)
    .output(PutLabelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
