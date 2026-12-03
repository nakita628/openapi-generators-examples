import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListImagesFilterSchema,
  ListImagesResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921ListImagesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImages: t.procedure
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
                  'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
              }),
          )
          .exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The repository with image IDs to be listed.' }),
        ),
        filter: z
          .intersection(
            ListImagesFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The filter key and value with which to filter your <code>ListImages</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
