import { os } from '@orpc/server'
import * as z from 'zod'
import { ListGatewayGroupsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListGatewayGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    description:
      'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListGatewayGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
