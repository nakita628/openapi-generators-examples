import { os } from '@orpc/server'
import { SendAutomationSignalRequestSchema, SendAutomationSignalResultSchema } from '../components'

export const postXAmzTargetAmazonSSMSendAutomationSignal = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.SendAutomationSignal',
    description:
      'Sends a signal to an Automation execution to change the current behavior or status of the execution. ',
    successDescription: 'Success',
  })
  .input(SendAutomationSignalRequestSchema)
  .output(SendAutomationSignalResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
