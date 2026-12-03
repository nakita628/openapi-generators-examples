import { os } from '@orpc/server'
import { DeleteExplainabilityExportRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeleteExplainabilityExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeleteExplainabilityExport',
    description: 'Deletes an Explainability export.',
    successDescription: 'Success',
  })
  .input(DeleteExplainabilityExportRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
