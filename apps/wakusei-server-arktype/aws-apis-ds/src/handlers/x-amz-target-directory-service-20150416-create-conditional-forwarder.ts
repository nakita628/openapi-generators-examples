import { os } from '@orpc/server'
import {
  CreateConditionalForwarderRequestSchema,
  CreateConditionalForwarderResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416CreateConditionalForwarder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
    description:
      'Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain.',
    successDescription: 'Success',
  })
  .input(CreateConditionalForwarderRequestSchema)
  .output(CreateConditionalForwarderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
