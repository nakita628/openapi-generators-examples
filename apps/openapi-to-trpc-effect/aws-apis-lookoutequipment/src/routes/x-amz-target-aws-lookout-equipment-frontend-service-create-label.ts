import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLabelRequestSchema, CreateLabelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
