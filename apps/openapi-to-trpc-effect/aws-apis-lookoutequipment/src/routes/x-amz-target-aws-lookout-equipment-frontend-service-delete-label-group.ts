import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLabelGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLabelGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
