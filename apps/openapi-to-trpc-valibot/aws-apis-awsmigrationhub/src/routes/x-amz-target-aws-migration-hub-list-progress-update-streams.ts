import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListProgressUpdateStreamsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter = t.router({
  postXAmzTargetAWSMigrationHubListProgressUpdateStreams: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListProgressUpdateStreamsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
