import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      GatewayGroupArn: z
        .intersection(
          ArnSchema,
          z.any().meta({ description: 'The gateway group ARN for which to list gateways.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListGatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
