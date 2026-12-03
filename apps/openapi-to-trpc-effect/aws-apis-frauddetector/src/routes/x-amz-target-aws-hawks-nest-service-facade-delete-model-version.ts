import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelVersionRequestSchema, DeleteModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteModelVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteModelVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
