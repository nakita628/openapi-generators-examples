import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindFacilitiesIncludeParameterInnerSchema),
        )
        .default(['address'])
        .exactOptional(),
    }),
  )
  .output(FacilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
