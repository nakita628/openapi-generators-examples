import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeImagesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeImages: t.procedure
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
          v.pipe(v.any(), v.description('The repository that contains the images to describe.')),
        ]),
        imageIds: v.optional(
          v.intersect([
            ImageIdentifierListSchema,
            v.pipe(v.any(), v.description('The list of image IDs for the requested repository.')),
          ]),
        ),
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
