import { os } from '@orpc/server'
import { PutJobFailureResultInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutJobFailureResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
    description:
      'Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only.',
    successDescription: 'Success',
  })
  .input(PutJobFailureResultInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
