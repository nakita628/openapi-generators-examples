import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListDiscoveredResourcesResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListDiscoveredResourcesRouter = t.router({
  postXAmzTargetAWSMigrationHubListDiscoveredResources: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProgressUpdateStream: v.intersect([
          ProgressUpdateStreamSchema,
          v.pipe(v.any(), v.description('The name of the ProgressUpdateStream.')),
        ]),
        MigrationTaskName: v.intersect([
          MigrationTaskNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
            ),
          ),
        ]),
      }),
    )
    .output(ListDiscoveredResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
