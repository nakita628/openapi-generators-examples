import { os } from '@orpc/server'
import {
  BatchDeleteImportDataRequestSchema,
  BatchDeleteImportDataResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportData = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    description:
      "<p>Deletes one or more import tasks, each identified by their import ID. Each import task has a number of records that can identify servers or applications. </p> <p>Amazon Web Services Application Discovery Service has built-in matching logic that will identify when discovered servers match existing entries that you've previously discovered, the information for the already-existing discovered server is updated. When you delete an import task that contains records that were used to match, the information in those matched records that comes from the deleted records will also be deleted.</p>",
    successDescription: 'Success',
  })
  .input(BatchDeleteImportDataRequestSchema)
  .output(BatchDeleteImportDataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
