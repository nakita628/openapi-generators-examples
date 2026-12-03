import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetPositionResponseSchema,
  PositionCoordinateValueSchema,
  UpdatePositionResponseSchema,
} from '../components'

export const getPositionsResourceIdentifierResourceType = os
  .route({
    method: 'GET',
    path: '/positions/{ResourceIdentifier}#resourceType',
    description:
      '<p>Get the position information for a given resource.</p> <important> <p>This action is no longer supported. Calls to retrieve the position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceIdentifier: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      ),
      resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
    }),
  )
  .output(GetPositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPositionsResourceIdentifierResourceType = os
  .route({
    method: 'PATCH',
    path: '/positions/{ResourceIdentifier}#resourceType',
    description:
      '<p>Update the position information of a resource.</p> <important> <p>This action is no longer supported. Calls to update the position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_UpdateResourcePosition.html">UpdateResourcePosition</a> API operation instead.</p> </important>',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceIdentifier: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      ),
      resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
      Position: v.pipe(
        v.array(PositionCoordinateValueSchema),
        v.description('The position information of the resource.'),
      ),
    }),
  )
  .output(UpdatePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
