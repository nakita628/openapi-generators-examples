import { os } from '@orpc/server'
import {
  DescribeExplainabilityExportRequestSchema,
  DescribeExplainabilityExportResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeExplainabilityExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeExplainabilityExport',
    description:
      'Describes an Explainability export created using the <a>CreateExplainabilityExport</a> operation.',
    successDescription: 'Success',
  })
  .input(DescribeExplainabilityExportRequestSchema)
  .output(DescribeExplainabilityExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
