import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListServicesOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServices',
    description: 'List services with summaries of detail data.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListServicesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
