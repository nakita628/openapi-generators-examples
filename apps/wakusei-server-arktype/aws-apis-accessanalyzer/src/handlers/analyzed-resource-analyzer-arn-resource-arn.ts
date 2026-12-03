import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetAnalyzedResourceResponseSchema } from '../components'

export const getAnalyzedResourceAnalyzerArnResourceArn = os
  .route({
    method: 'GET',
    path: '/analyzed-resource#analyzerArn&resourceArn',
    description: 'Retrieves information about a resource that was analyzed.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      resourceArn: type('string').and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
    }),
  )
  .output(GetAnalyzedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
