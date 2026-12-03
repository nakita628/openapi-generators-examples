import { os } from '@orpc/server'
import { type } from 'arktype'
import { FacilityListSchema, FindFacilitiesIncludeParameterInnerSchema } from '../components'

export const getFacilities = os
  .route({
    method: 'GET',
    path: '/facilities',
    tags: ['Facilities'],
    summary: 'Retrieve all facilities',
    description:
      'Provides a listing of available datacenters where you can provision Packet devices.',
    deprecated: true,
    successDescription: 'ok',
  })
  .input(
    type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindFacilitiesIncludeParameterInnerSchema).array(),
      ),
    }),
  )
  .output(FacilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
