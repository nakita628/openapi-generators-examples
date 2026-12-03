import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetLifecyclePolicyPreviewResponseSchema,
  ImageIdentifierListSchema,
  LifecyclePolicyPreviewFilterSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview: t.procedure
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
                    'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
                }),
            )
            .exactOptional(),
          repositoryName: z.intersection(
            RepositoryNameSchema,
            z.any().meta({ description: 'The name of the repository.' }),
          ),
          imageIds: z
            .intersection(
              ImageIdentifierListSchema,
              z.any().meta({ description: 'The list of imageIDs to be included.' }),
            )
            .exactOptional(),
          filter: z
            .intersection(
              LifecyclePolicyPreviewFilterSchema,
              z
                .any()
                .meta({
                  description:
                    'An optional parameter that filters results based on image tag status and all tags, if tagged.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(GetLifecyclePolicyPreviewResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
