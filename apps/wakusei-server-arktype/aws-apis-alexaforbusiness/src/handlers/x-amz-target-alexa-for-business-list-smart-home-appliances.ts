import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    description: 'Lists all of the smart home appliances associated with a room.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      RoomArn: type(ArnSchema).and(
        type('unknown').describe('The room that the appliances are associated with.'),
      ),
    }),
  )
  .output(ListSmartHomeAppliancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
