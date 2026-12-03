import { os } from '@orpc/server'
import { UpdateStreamModeInputSchema } from '../components'

export const postXAmzTargetKinesis20131202UpdateStreamMode = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
    description:
      ' Updates the capacity mode of the data stream. Currently, in Kinesis Data Streams, you can choose between an <b>on-demand</b> capacity mode and a <b>provisioned</b> capacity mode for your data stream. ',
    successDescription: 'Success',
  })
  .input(UpdateStreamModeInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
