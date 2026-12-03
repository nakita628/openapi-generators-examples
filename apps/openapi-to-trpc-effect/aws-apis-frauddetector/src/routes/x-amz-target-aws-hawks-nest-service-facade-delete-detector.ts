import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDetectorRequestSchema, DeleteDetectorResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteDetectorRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteDetector: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDetectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDetectorResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
