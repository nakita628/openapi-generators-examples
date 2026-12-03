import { os } from '@orpc/server'
import {
  UpdateConditionalForwarderRequestSchema,
  UpdateConditionalForwarderResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416UpdateConditionalForwarder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder',
    description:
      'Updates a conditional forwarder that has been set up for your Amazon Web Services directory.',
    successDescription: 'Success',
  })
  .input(UpdateConditionalForwarderRequestSchema)
  .output(UpdateConditionalForwarderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
