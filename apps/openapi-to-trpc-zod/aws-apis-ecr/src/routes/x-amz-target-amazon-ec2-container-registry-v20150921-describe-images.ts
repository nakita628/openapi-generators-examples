import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
                  'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe images. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository that contains the images to describe.' }),
        ),
        imageIds: z
          .intersection(
            ImageIdentifierListSchema,
            z.any().meta({ description: 'The list of image IDs for the requested repository.' }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            DescribeImagesFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The filter key and value with which to filter your <code>DescribeImages</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
