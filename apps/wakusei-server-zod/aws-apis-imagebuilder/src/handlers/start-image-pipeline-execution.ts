import { os } from '@orpc/server'
import * as z from 'zod'
import { StartImagePipelineExecutionResponseSchema } from '../components'

export const putStartImagePipelineExecution = os
  .route({
    method: 'PUT',
    path: '/StartImagePipelineExecution',
    description: 'Manually triggers a pipeline to create an image.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imagePipelineArn: z
        .string()
        .regex(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
        }),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token used to make this request idempotent.' }),
    }),
  )
  .output(StartImagePipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
