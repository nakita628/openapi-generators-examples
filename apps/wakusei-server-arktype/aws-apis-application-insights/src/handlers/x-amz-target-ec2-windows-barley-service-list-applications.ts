import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListApplicationsResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    description: 'Lists the IDs of the applications that you are monitoring. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
