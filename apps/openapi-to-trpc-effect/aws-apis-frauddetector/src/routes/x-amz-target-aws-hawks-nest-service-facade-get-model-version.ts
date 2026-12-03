import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetModelVersionRequestSchema, GetModelVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetModelVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetModelVersion: t.procedure
    .input(Schema.toStandardSchemaV1(GetModelVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetModelVersionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
