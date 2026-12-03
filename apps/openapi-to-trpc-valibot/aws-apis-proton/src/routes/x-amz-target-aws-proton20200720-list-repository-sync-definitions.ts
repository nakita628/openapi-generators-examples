import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(v.string()),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The repository name.')),
        ]),
        repositoryProvider: v.intersect([
          RepositoryProviderSchema,
          v.pipe(v.any(), v.description('The repository provider.')),
        ]),
        syncType: v.intersect([
          SyncTypeSchema,
          v.pipe(
            v.any(),
            v.description('The sync type. The only supported value is <code>TEMPLATE_SYNC</code>.'),
          ),
        ]),
      }),
    )
    .output(ListRepositorySyncDefinitionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
