import { os } from '@orpc/server'
import { PutJobSuccessResultInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709PutJobSuccessResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
    description:
      'Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only.',
    successDescription: 'Success',
  })
  .input(PutJobSuccessResultInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
