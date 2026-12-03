import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListApplicationsResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    description: 'Lists the IDs of the applications that you are monitoring. ',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
