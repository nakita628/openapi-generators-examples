import { os } from '@orpc/server'
import * as z from 'zod'
import { GetClassifiersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetClassifiers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetClassifiers',
    description: 'Lists all classifier objects in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetClassifiersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
