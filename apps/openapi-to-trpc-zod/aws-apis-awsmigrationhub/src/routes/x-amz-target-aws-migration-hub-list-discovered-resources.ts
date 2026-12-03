import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListDiscoveredResourcesResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListDiscoveredResourcesRouter = t.router({
  postXAmzTargetAWSMigrationHubListDiscoveredResources: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProgressUpdateStream: z.intersection(
          ProgressUpdateStreamSchema,
          z.any().meta({ description: 'The name of the ProgressUpdateStream.' }),
        ),
        MigrationTaskName: z.intersection(
          MigrationTaskNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
            }),
        ),
      }),
    )
    .output(ListDiscoveredResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
