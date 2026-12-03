import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelRequestSchema, CreateModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
