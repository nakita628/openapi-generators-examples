import { os } from '@orpc/server'
import {
  DeleteConditionalForwarderRequestSchema,
  DeleteConditionalForwarderResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DeleteConditionalForwarder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
    description:
      'Deletes a conditional forwarder that has been set up for your Amazon Web Services directory.',
    successDescription: 'Success',
  })
  .input(DeleteConditionalForwarderRequestSchema)
  .output(DeleteConditionalForwarderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
