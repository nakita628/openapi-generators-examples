import { os } from '@orpc/server'
import { NotifyWorkersRequestSchema, NotifyWorkersResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117NotifyWorkers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.NotifyWorkers',
    description:
      ' The <code>NotifyWorkers</code> operation sends an email to one or more Workers that you specify with the Worker ID. You can specify up to 100 Worker IDs to send the same message with a single call to the NotifyWorkers operation. The NotifyWorkers operation will send a notification email to a Worker only if you have previously approved or rejected work from the Worker. ',
    successDescription: 'Success',
  })
  .input(NotifyWorkersRequestSchema)
  .output(NotifyWorkersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
