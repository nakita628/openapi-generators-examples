import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    description: 'Lists all of the smart home appliances associated with a room.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RoomArn: z.intersection(
        ArnSchema,
        z.any().meta({ description: 'The room that the appliances are associated with.' }),
      ),
    }),
  )
  .output(ListSmartHomeAppliancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
