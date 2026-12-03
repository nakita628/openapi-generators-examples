import { os } from '@orpc/server'
import {
  CreateForecastExportJobRequestSchema,
  CreateForecastExportJobResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastCreateForecastExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.CreateForecastExportJob',
    description:
      '<p>Exports a forecast created by the <a>CreateForecast</a> operation to your Amazon Simple Storage Service (Amazon S3) bucket. The forecast file name will match the following conventions:</p> <p>&lt;ForecastExportJobName&gt;_&lt;ExportTimestamp&gt;_&lt;PartNumber&gt;</p> <p>where the &lt;ExportTimestamp&gt; component is in Java SimpleDateFormat (yyyy-MM-ddTHH-mm-ssZ).</p> <p>You must specify a <a>DataDestination</a> object that includes an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket. For more information, see <a>aws-forecast-iam-roles</a>.</p> <p>For more information, see <a>howitworks-forecast</a>.</p> <p>To get a list of all your forecast export jobs, use the <a>ListForecastExportJobs</a> operation.</p> <note> <p>The <code>Status</code> of the forecast export job must be <code>ACTIVE</code> before you can access the forecast in your Amazon S3 bucket. To get the status, use the <a>DescribeForecastExportJob</a> operation.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateForecastExportJobRequestSchema)
  .output(CreateForecastExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
