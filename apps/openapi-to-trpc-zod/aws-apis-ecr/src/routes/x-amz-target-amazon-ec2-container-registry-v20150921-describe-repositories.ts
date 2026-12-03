import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositoriesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRepositories: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        registryId: z
          .intersection(
            RegistryIdSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services account ID associated with the registry that contains the repositories to be described. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryNames: z
          .intersection(
            RepositoryNameListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRepositoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
