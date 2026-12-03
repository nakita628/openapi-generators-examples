import { os } from '@orpc/server'
import { CreateWorkerBlockRequestSchema, CreateWorkerBlockResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlock = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    description:
      'The <code>CreateWorkerBlock</code> operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers.',
    successDescription: 'Success',
  })
  .input(CreateWorkerBlockRequestSchema)
  .output(CreateWorkerBlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
