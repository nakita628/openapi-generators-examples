import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLabelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLabelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
