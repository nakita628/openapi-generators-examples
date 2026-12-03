import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListProgressUpdateStreamsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter = t.router({
  postXAmzTargetAWSMigrationHubListProgressUpdateStreams: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListProgressUpdateStreamsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
