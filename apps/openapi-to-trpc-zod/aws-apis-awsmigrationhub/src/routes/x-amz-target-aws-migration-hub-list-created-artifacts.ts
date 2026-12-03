import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListCreatedArtifactsResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListCreatedArtifactsRouter = t.router({
  postXAmzTargetAWSMigrationHubListCreatedArtifacts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProgressUpdateStream: z.intersection(
          ProgressUpdateStreamSchema,
          z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
        ),
        MigrationTaskName: z.intersection(
          MigrationTaskNameSchema,
          z
            .any()
            .meta({
              description:
                'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
            }),
        ),
      }),
    )
    .output(ListCreatedArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
