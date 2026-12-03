import { os } from '@orpc/server'
import { type } from 'arktype'
import { StartImagePipelineExecutionResponseSchema } from '../components'

export const putStartImagePipelineExecution = os
  .route({
    method: 'PUT',
    path: '/StartImagePipelineExecution',
    description: 'Manually triggers a pipeline to create an image.',
    successDescription: 'Success',
  })
  .input(
    type({
      imagePipelineArn: type('string')
        .and(/^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\/[a-z0-9-_]+$/)
        .describe(
          'The Amazon Resource Name (ARN) of the image pipeline that you want to manually invoke.',
        ),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The idempotency token used to make this request idempotent.'),
    }),
  )
  .output(StartImagePipelineExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
