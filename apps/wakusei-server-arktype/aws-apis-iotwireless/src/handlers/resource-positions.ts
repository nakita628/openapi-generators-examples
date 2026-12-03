import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetResourcePositionResponseSchema,
  UpdateResourcePositionResponseSchema,
} from '../components'

export const getResourcePositionsResourceIdentifierResourceType = os
  .route({
    method: 'GET',
    path: '/resource-positions/{ResourceIdentifier}#resourceType',
    description:
      'Get the position information for a given wireless device or a wireless gateway resource. The position information uses the <a href="https://gisgeography.com/wgs84-world-geodetic-system/"> World Geodetic System (WGS84)</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceIdentifier: type('string').and(
        /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
      ),
      resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
    }),
  )
  .output(GetResourcePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourcePositionsResourceIdentifierResourceType = os
  .route({
    method: 'PATCH',
    path: '/resource-positions/{ResourceIdentifier}#resourceType',
    description:
      'Update the position information of a given wireless device or a wireless gateway resource. The position coordinates are based on the <a href="https://gisgeography.com/wgs84-world-geodetic-system/"> World Geodetic System (WGS84)</a>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceIdentifier: type('string').and(
        /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
      ),
      resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
      'GeoJsonPayload?': type('string').describe(
        'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
      ),
    }),
  )
  .output(UpdateResourcePositionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
