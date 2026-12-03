import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImagePipelinesResponseSchema } from '../components'

export const postListImagePipelines = os
  .route({
    method: 'POST',
    path: '/ListImagePipelines',
    description: 'Returns a list of image pipelines.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(ListImagePipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
