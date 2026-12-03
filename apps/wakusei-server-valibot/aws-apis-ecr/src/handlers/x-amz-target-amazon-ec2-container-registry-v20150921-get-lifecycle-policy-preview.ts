import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      registryId: v.optional(
        v.intersect([
          RegistryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
            ),
          ),
        ]),
      ),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository.')),
      ]),
      imageIds: v.optional(
        v.intersect([
          ImageIdentifierListSchema,
          v.pipe(v.any(), v.description('The list of imageIDs to be included.')),
        ]),
      ),
      filter: v.optional(
        v.intersect([
          LifecyclePolicyPreviewFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional parameter that filters results based on image tag status and all tags, if tagged.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetLifecyclePolicyPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
