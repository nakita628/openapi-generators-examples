import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteImagePipelineResponseSchema } from '../components'

export const deleteDeleteImagePipelineImagePipelineArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteImagePipeline#imagePipelineArn',
    description: 'Deletes an image pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imagePipelineArn: z
        .string()
        .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
    }),
  )
  .output(DeleteImagePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
