import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeImageScanFindingsResponseSchema,
  ImageIdentifierSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings',
    description: 'Returns the scan findings for the specified image.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'registryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
        ),
      ),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe(
          'The repository for the image for which to describe the scan findings.',
        ),
      ),
      imageId: ImageIdentifierSchema,
    }),
  )
  .output(DescribeImageScanFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
