import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
                  "The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described. If you do not specify a registry, the default public registry is assumed.",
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
      }),
    )
    .output(DescribeImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
