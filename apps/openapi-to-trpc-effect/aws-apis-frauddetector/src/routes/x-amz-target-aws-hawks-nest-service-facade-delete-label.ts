import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLabelRequestSchema, DeleteLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteLabel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLabelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
