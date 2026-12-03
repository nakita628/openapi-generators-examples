import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetLifecyclePolicyPreviewResponseSchema,
  ImageIdentifierListSchema,
  LifecyclePolicyPreviewFilterSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
    description:
      'Retrieves the results of the lifecycle policy preview request for the specified repository.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
