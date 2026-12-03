import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          registryId: v.intersect([
            RegistryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
              ),
            ),
          ]),
          repositoryNames: v.intersect([
            RepositoryNameListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeRepositoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
