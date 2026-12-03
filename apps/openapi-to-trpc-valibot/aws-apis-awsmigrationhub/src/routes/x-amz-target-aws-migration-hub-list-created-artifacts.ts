import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListCreatedArtifactsResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListCreatedArtifactsRouter = t.router({
  postXAmzTargetAWSMigrationHubListCreatedArtifacts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProgressUpdateStream: v.intersect([
          ProgressUpdateStreamSchema,
          v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
        ]),
        MigrationTaskName: v.intersect([
          MigrationTaskNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
            ),
          ),
        ]),
      }),
    )
    .output(ListCreatedArtifactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
