import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListRepositorySyncDefinitionsOutputSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  SyncTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListRepositorySyncDefinitionsRouter = t.router({
  postXAmzTargetAwsProton20200720ListRepositorySyncDefinitions: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository name.' }),
        ),
        repositoryProvider: z.intersection(
          RepositoryProviderSchema,
          z.any().meta({ description: 'The repository provider.' }),
        ),
        syncType: z.intersection(
          SyncTypeSchema,
          z
            .any()
            .meta({
              description: 'The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.',
            }),
        ),
      }),
    )
    .output(ListRepositorySyncDefinitionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
