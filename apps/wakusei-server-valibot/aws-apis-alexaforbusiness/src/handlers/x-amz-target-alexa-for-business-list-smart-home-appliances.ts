import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSmartHomeAppliances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    description: 'Lists all of the smart home appliances associated with a room.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      RoomArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The room that the appliances are associated with.')),
      ]),
    }),
  )
  .output(ListSmartHomeAppliancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
