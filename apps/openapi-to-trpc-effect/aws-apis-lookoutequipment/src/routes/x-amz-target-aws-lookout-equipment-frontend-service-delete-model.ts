import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
