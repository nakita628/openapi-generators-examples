import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetClassifiersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetClassifiers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetClassifiers',
    description: 'Lists all classifier objects in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(GetClassifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
