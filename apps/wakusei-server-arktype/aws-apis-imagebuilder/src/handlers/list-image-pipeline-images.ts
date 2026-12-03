import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListImagePipelineImagesResponseSchema } from '../components'

export const postListImagePipelineImages = os
  .route({
    method: 'POST',
    path: '/ListImagePipelineImages',
    description: 'Returns a list of images created by the specified pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      imagePipelineArn: type('string')
        .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
        ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
    }),
  )
  .output(ListImagePipelineImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
