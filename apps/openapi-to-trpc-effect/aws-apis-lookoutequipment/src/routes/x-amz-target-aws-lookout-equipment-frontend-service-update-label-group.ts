import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateLabelGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLabelGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
