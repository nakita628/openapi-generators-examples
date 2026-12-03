import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGatewayGroupsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListGatewayGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    description:
      'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListGatewayGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
