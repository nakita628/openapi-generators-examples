import { os } from '@orpc/server'
import { DescribeHumanTaskUiRequestSchema, DescribeHumanTaskUiResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeHumanTaskUi = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeHumanTaskUi',
    description:
      'Returns information about the requested human task user interface (worker task template).',
    successDescription: 'Success',
  })
  .input(DescribeHumanTaskUiRequestSchema)
  .output(DescribeHumanTaskUiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
