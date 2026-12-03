import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLabelRequestSchema, DeleteLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteLabel: t.procedure
    .input(DeleteLabelRequestSchema)
    .output(DeleteLabelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
