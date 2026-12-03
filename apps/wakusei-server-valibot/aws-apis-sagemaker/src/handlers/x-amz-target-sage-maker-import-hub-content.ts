import { os } from '@orpc/server'
import { ImportHubContentRequestSchema, ImportHubContentResponseSchema } from '../components'

export const postXAmzTargetSageMakerImportHubContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ImportHubContent',
    description:
      '<p>Import hub content.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(ImportHubContentRequestSchema)
  .output(ImportHubContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
