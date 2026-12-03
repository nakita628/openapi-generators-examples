import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeRepositoriesResponseSchema,
  RegistryIdSchema,
  RepositoryNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeRepositoriesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeRepositories: t.procedure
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
                  "The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not specify a registry, the default public registry is assumed.",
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
