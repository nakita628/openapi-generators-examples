import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetHomeRegionRequestSchema, GetHomeRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionRouter = t.router({
  postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion: t.procedure
    .input(Schema.toStandardSchemaV1(GetHomeRegionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetHomeRegionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
