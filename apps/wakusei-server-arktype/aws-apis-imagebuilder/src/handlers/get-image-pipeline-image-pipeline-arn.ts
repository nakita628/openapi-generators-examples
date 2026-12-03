import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetImagePipelineResponseSchema } from '../components'

export const getGetImagePipelineImagePipelineArn = os
  .route({
    method: 'GET',
    path: '/GetImagePipeline#imagePipelineArn',
    description: 'Gets an image pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      imagePipelineArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/,
      ),
    }),
  )
  .output(GetImagePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
