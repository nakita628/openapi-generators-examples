import { initTRPC, TRPCError } from '@trpc/server'
import { GetHomeRegionRequestSchema, GetHomeRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegionRouter = t.router({
  postXAmzTargetAWSMigrationHubMultiAccountServiceGetHomeRegion: t.procedure
    .input(GetHomeRegionRequestSchema)
    .output(GetHomeRegionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
