import { os } from '@orpc/server'
import * as z from 'zod'
import { As2StationEntitySchema } from '../components'

export const getAs2Stations = os
  .route({
    method: 'GET',
    path: '/as2_stations',
    tags: ['as2_stations'],
    summary: 'List As2 Stations',
    description: 'List As2 Stations',
    successDescription: 'A list of As2Stations objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(As2StationEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAs2Stations = os
  .route({
    method: 'POST',
    path: '/as2_stations',
    tags: ['as2_stations'],
    summary: 'Create As2 Station',
    description: 'Create As2 Station',
    successStatus: 201,
    successDescription: 'The As2Stations object.',
  })
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAs2StationsId = os
  .route({
    method: 'GET',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Show As2 Station',
    description: 'Show As2 Station',
    successDescription: 'The As2Stations object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAs2StationsId = os
  .route({
    method: 'DELETE',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Delete As2 Station',
    description: 'Delete As2 Station',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAs2StationsId = os
  .route({
    method: 'PATCH',
    path: '/as2_stations/{id}',
    tags: ['as2_stations'],
    summary: 'Update As2 Station',
    description: 'Update As2 Station',
    successDescription: 'The As2Stations object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(As2StationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
