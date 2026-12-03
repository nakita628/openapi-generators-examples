import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListGatewayGroupsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListGatewayGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    description:
      'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListGatewayGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
