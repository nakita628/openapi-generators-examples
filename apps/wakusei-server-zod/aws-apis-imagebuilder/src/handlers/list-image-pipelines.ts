import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListImagePipelinesResponseSchema } from '../components'

export const postListImagePipelines = os
  .route({
    method: 'POST',
    path: '/ListImagePipelines',
    description: 'Returns a list of image pipelines.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(ListImagePipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
