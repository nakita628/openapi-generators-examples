import { os } from '@orpc/server'
import { CancelCommandRequestSchema, CancelCommandResultSchema } from '../components'

export const postXAmzTargetAmazonSSMCancelCommand = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CancelCommand',
    description:
      'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
    successDescription: 'Success',
  })
  .input(CancelCommandRequestSchema)
  .output(CancelCommandResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
