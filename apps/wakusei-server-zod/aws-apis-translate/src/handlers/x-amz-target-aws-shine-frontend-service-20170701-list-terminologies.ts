import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTerminologiesResponseSchema } from '../components'

export const postXAmzTargetAWSShineFrontendService20170701ListTerminologies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    description: 'Provides a list of custom terminologies associated with your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListTerminologiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
