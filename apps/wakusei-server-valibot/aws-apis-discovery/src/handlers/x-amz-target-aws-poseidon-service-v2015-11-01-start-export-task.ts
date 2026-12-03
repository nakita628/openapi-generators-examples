import { os } from '@orpc/server'
import { StartExportTaskRequestSchema, StartExportTaskResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101StartExportTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartExportTask',
    description:
      '<p> Begins the export of discovered data to an S3 bucket.</p> <p> If you specify <code>agentIds</code> in a filter, the task exports up to 72 hours of detailed data collected by the identified Application Discovery Agent, including network, process, and performance details. A time range for exported agent data may be set by using <code>startTime</code> and <code>endTime</code>. Export of detailed agent data is limited to five concurrently running exports. </p> <p> If you do not include an <code>agentIds</code> filter, summary data is exported that includes both Amazon Web Services Agentless Discovery Connector data and summary data from Amazon Web Services Discovery Agents. Export of summary data is limited to two exports per day. </p>',
    successDescription: 'Success',
  })
  .input(StartExportTaskRequestSchema)
  .output(StartExportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
