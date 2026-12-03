import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImagePipelinesResponseSchema } from '../components'

export const postListImagePipelines = os
  .route({
    method: 'POST',
    path: '/ListImagePipelines',
    description: 'Returns a list of image pipelines.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>distributionConfigurationArn</code> </p> </li> <li> <p> <code>imageRecipeArn</code> </p> </li> <li> <p> <code>infrastructureConfigurationArn</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>status</code> </p> </li> </ul>',
        ),
    }),
  )
  .output(ListImagePipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
