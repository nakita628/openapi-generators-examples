import { os } from '@orpc/server'
import * as z from 'zod'
import { ListApplicationsResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    description: 'Lists the IDs of the applications that you are monitoring. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
