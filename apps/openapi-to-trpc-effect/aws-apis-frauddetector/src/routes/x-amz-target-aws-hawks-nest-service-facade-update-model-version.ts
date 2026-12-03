import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateModelVersionRequestSchema, UpdateModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateModelVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateModelVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
