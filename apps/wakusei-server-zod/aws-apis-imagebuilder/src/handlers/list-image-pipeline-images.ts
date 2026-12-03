import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListImagePipelineImagesResponseSchema } from '../components'

export const postListImagePipelineImages = os
  .route({
    method: 'POST',
    path: '/ListImagePipelineImages',
    description: 'Returns a list of images created by the specified pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      imagePipelineArn: z
        .string()
        .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
        }),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(ListImagePipelineImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
