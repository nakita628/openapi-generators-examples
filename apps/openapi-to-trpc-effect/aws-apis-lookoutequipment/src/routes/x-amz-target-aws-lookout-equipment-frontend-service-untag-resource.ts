import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
