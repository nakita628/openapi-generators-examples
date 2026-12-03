import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLabelGroupRequestSchema, CreateLabelGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLabelGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLabelGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
