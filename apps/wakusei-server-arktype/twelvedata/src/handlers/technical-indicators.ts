import { os } from '@orpc/server'
import { GetTechnicalIndicators200ResponseSchema } from '../components'

export const getTechnicalIndicators = os
  .route({
    method: 'GET',
    path: '/technical_indicators',
    tags: ['reference_data'],
    summary: 'Technical indicators',
    description:
      'The technical indicators endpoint provides a comprehensive list of available technical indicators, each represented as an object. This endpoint is useful for developers looking to integrate a variety of technical analysis tools into their applications, allowing for streamlined access to indicator data without needing to manually configure each one.',
  })
  .output(GetTechnicalIndicators200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
