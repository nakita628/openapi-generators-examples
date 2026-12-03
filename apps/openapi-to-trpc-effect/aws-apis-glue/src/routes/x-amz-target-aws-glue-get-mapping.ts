import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMappingRequestSchema, GetMappingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMappingRouter = t.router({
  postXAmzTargetAWSGlueGetMapping: t.procedure
    .input(Schema.toStandardSchemaV1(GetMappingRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMappingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
