import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImagePipelineImagesResponseSchema } from '../components'

export const postListImagePipelineImages = os
  .route({
    method: 'POST',
    path: '/ListImagePipelineImages',
    description: 'Returns a list of images created by the specified pipeline.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      imagePipelineArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(ListImagePipelineImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
