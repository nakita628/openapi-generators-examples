import { os } from '@orpc/server'
import { ExportConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ExportConfigurations',
    description:
      '<p>Deprecated. Use <code>StartExportTask</code> instead.</p> <p>Exports all discovered configuration data to an Amazon S3 bucket or an application that enables you to view and evaluate the data. Data includes tags and tag associations, processes, connections, servers, and system performance. This API returns an export ID that you can query using the <i>DescribeExportConfigurations</i> API. The system imposes a limit of two configuration exports in six hours.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(ExportConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
