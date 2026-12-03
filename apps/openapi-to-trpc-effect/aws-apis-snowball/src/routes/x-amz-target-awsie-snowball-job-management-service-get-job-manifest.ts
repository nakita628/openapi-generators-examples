import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobManifestRequestSchema, GetJobManifestResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetJobManifestRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifest: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobManifestRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobManifestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
