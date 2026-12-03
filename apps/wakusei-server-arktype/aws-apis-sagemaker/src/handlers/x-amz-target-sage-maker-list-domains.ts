import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDomainsResponseSchema } from '../components'

export const postXAmzTargetSageMakerListDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDomains',
    description: 'Lists the domains.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
