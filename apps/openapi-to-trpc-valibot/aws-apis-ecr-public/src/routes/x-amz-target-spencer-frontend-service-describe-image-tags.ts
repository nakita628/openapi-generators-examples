import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeImageTagsResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeImageTagsRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeImageTags: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        registryId: v.optional(
          v.intersect([
            RegistryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
              ),
            ),
          ]),
        ),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the repository that contains the image tag details to describe.',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeImageTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
