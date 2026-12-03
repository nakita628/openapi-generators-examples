import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetectProtectiveEquipmentRequestSchema,
  DetectProtectiveEquipmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectProtectiveEquipmentRouter = t.router({
  postXAmzTargetRekognitionServiceDetectProtectiveEquipment: t.procedure
    .input(Schema.toStandardSchemaV1(DetectProtectiveEquipmentRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectProtectiveEquipmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
