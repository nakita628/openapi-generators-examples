import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The name of the repository.'),
      ),
      'imageIds?': type(ImageIdentifierListSchema).and(
        type('unknown').describe('The list of imageIDs to be included.'),
      ),
      'filter?': type(LifecyclePolicyPreviewFilterSchema).and(
        type('unknown').describe(
          'An optional parameter that filters results based on image tag status and all tags, if tagged.',
        ),
      ),
    }),
  )
  .output(GetLifecyclePolicyPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
