import { os } from '@orpc/server'
import { ListArchivesRequestSchema, ListArchivesResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListArchives = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListArchives',
    description:
      'Lists your archives. You can either list all the archives or you can provide a prefix to match to the archive names. Filter parameters are exclusive.',
    successDescription: 'Success',
  })
  .input(ListArchivesRequestSchema)
  .output(ListArchivesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
