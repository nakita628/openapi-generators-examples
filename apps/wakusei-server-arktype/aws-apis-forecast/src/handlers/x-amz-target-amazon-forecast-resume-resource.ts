import { os } from '@orpc/server'
import { ResumeResourceRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastResumeResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.ResumeResource',
    description: 'Resumes a stopped monitor resource.',
    successDescription: 'Success',
  })
  .input(ResumeResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
