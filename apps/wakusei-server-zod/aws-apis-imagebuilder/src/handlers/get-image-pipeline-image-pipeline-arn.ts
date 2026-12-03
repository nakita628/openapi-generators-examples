import { os } from '@orpc/server'
import * as z from 'zod'
import { GetImagePipelineResponseSchema } from '../components'

export const getGetImagePipelineImagePipelineArn = os
  .route({
    method: 'GET',
    path: '/GetImagePipeline#imagePipelineArn',
    description: 'Gets an image pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imagePipelineArn: z
        .string()
        .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/),
    }),
  )
  .output(GetImagePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
