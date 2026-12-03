import { os } from '@orpc/server'
import { DeregisterStreamConsumerInputSchema } from '../components'

export const postXAmzTargetKinesis20131202DeregisterStreamConsumer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
    description:
      "<p>To deregister a consumer, provide its ARN. Alternatively, you can provide the ARN of the data stream and the name you gave the consumer when you registered it. You may also provide all three parameters, as long as they don't conflict with each other. If you don't know the name or ARN of the consumer that you want to deregister, you can use the <a>ListStreamConsumers</a> operation to get a list of the descriptions of all the consumers that are currently registered with a given data stream. The description of a consumer contains its name and ARN.</p> <p>This operation has a limit of five transactions per second per stream.</p>",
    successDescription: 'Success',
  })
  .input(DeregisterStreamConsumerInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
