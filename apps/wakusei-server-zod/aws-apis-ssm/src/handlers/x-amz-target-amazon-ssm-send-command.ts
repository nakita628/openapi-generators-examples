import { os } from '@orpc/server'
import { SendCommandRequestSchema, SendCommandResultSchema } from '../components'

export const postXAmzTargetAmazonSSMSendCommand = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.SendCommand',
    description: 'Runs commands on one or more managed nodes.',
    successDescription: 'Success',
  })
  .input(SendCommandRequestSchema)
  .output(SendCommandResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
