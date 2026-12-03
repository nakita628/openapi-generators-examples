import { os } from '@orpc/server'
import { DeleteHumanTaskUiRequestSchema, DeleteHumanTaskUiResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteHumanTaskUi = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteHumanTaskUi',
    description:
      '<p>Use this operation to delete a human task user interface (worker task template).</p> <p> To see a list of human task user interfaces (work task templates) in your account, use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListHumanTaskUis.html">ListHumanTaskUis</a>. When you delete a worker task template, it no longer appears when you call <code>ListHumanTaskUis</code>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteHumanTaskUiRequestSchema)
  .output(DeleteHumanTaskUiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
