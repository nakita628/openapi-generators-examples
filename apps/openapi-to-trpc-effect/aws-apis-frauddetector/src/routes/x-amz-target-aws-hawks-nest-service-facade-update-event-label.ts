import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEventLabelRequestSchema, UpdateEventLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabel: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEventLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEventLabelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
