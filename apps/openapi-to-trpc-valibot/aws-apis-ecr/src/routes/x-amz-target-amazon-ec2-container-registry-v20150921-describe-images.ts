import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeImagesFilterSchema,
  DescribeImagesResponseSchema,
  ImageIdentifierListSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImagesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImages: t.procedure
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
                'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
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
        filter: v.optional(
          v.intersect([
            DescribeImagesFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filter key and value with which to filter your <code>DescribeImages</code> results.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
