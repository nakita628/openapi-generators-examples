import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetAnalyzedResourceResponseSchema } from '../components'

export const getAnalyzedResourceAnalyzerArnResourceArn = os
  .route({
    method: 'GET',
    path: '/analyzed-resource#analyzerArn&resourceArn',
    description: 'Retrieves information about a resource that was analyzed.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      analyzerArn: v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
      resourceArn: v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
    }),
  )
  .output(GetAnalyzedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
