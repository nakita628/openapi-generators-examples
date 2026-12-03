import { os } from '@orpc/server'
import {
  CreateExplainabilityExportRequestSchema,
  CreateExplainabilityExportResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastCreateExplainabilityExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.CreateExplainabilityExport',
    description:
      '<p>Exports an Explainability resource created by the <a>CreateExplainability</a> operation. Exported files are exported to an Amazon Simple Storage Service (Amazon S3) bucket.</p> <p>You must specify a <a>DataDestination</a> object that includes an Amazon S3 bucket and an Identity and Access Management (IAM) role that Amazon Forecast can assume to access the Amazon S3 bucket. For more information, see <a>aws-forecast-iam-roles</a>.</p> <note> <p>The <code>Status</code> of the export job must be <code>ACTIVE</code> before you can access the export in your Amazon S3 bucket. To get the status, use the <a>DescribeExplainabilityExport</a> operation.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateExplainabilityExportRequestSchema)
  .output(CreateExplainabilityExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
