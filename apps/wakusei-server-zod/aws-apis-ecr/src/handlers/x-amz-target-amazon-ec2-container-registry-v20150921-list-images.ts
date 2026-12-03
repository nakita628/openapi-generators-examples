import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListImagesFilterSchema,
  ListImagesResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921ListImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
    description:
      '<p>Lists all the image IDs for the specified repository.</p> <p>You can filter images based on whether or not they are tagged by using the <code>tagStatus</code> filter and specifying either <code>TAGGED</code>, <code>UNTAGGED</code> or <code>ANY</code>. For example, you can filter your results to return only <code>UNTAGGED</code> images and then pipe that result to a <a>BatchDeleteImage</a> operation to delete them. Or, you can filter your results to return only <code>TAGGED</code> images to list all of the tags in your repository.</p>',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
