import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataQualityResultRequestSchema,
  GetDataQualityResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataQualityResultRouter = t.router({
  postXAmzTargetAWSGlueGetDataQualityResult: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataQualityResultRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataQualityResultResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
