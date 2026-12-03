import { os } from '@orpc/server'
import * as z from 'zod'
import { ListHITsResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListHITs',
    description:
      " The <code>ListHITs</code> operation returns all of a Requester's HITs. The operation returns HITs of any status, except for HITs that have been deleted of with the DeleteHIT operation or that have been auto-deleted. ",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListHITsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
