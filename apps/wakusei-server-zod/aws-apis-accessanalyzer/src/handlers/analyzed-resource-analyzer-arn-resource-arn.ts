import { os } from '@orpc/server'
import * as z from 'zod'
import { GetAnalyzedResourceResponseSchema } from '../components'

export const getAnalyzedResourceAnalyzerArnResourceArn = os
  .route({
    method: 'GET',
    path: '/analyzed-resource#analyzerArn&resourceArn',
    description: 'Retrieves information about a resource that was analyzed.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      analyzerArn: z.string().regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      resourceArn: z.string().regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
    }),
  )
  .output(GetAnalyzedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
