import { os } from '@orpc/server'
import {
  DescribeMailboxExportJobRequestSchema,
  DescribeMailboxExportJobResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDescribeMailboxExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob',
    description: 'Describes the current status of a mailbox export job.',
    successDescription: 'Success',
  })
  .input(DescribeMailboxExportJobRequestSchema)
  .output(DescribeMailboxExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
