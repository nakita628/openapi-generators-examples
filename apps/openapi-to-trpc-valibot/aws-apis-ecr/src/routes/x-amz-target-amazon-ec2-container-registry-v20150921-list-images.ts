import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        registryId: v.optional(
          v.intersect([
            RegistryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Web Services account ID associated with the registry that contains the repository in which to list images. If you do not specify a registry, the default registry is assumed.',
              ),
            ),
          ]),
        ),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The repository with image IDs to be listed.')),
        ]),
        filter: v.optional(
          v.intersect([
            ListImagesFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filter key and value with which to filter your <code>ListImages</code> results.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
