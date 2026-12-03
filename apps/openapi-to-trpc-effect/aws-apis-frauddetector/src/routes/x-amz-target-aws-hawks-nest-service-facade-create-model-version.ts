import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelVersionRequestSchema, CreateModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
