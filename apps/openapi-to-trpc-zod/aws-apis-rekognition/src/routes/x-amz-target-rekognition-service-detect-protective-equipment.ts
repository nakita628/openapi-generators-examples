import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetectProtectiveEquipmentRequestSchema,
  DetectProtectiveEquipmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDetectProtectiveEquipmentRouter = t.router({
  postXAmzTargetRekognitionServiceDetectProtectiveEquipment: t.procedure
    .input(DetectProtectiveEquipmentRequestSchema)
    .output(DetectProtectiveEquipmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
