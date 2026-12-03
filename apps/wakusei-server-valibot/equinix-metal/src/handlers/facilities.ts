import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindFacilitiesIncludeParameterInnerSchema),
        ),
      ),
      exclude: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FindFacilitiesIncludeParameterInnerSchema),
          ),
          ['address'],
        ),
      ),
    }),
  )
  .output(FacilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
