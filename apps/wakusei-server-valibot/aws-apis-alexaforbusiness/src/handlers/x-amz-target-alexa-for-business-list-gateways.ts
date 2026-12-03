import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListGatewaysResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListGateways = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListGateways',
    description:
      'Retrieves a list of gateway summaries. Use GetGateway to retrieve details of a specific gateway. An optional gateway group ARN can be provided to only retrieve gateway summaries of gateways that are associated with that gateway group ARN.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      GatewayGroupArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The gateway group ARN for which to list gateways.')),
        ]),
      ),
    }),
  )
  .output(ListGatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
