import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  IsOnlineSchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SerialNumberSchema,
  SpotGetSchema,
  SpotSetSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getSpots = os
  .route({
    method: 'GET',
    path: '/spots',
    tags: ['spots'],
    summary: 'Get all spots',
    successDescription: 'A JSON object containing a list of spots',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      is_online: IsOnlineSchema.exactOptional(),
      request_counter: RequestCounterSchema.exactOptional(),
      serial_number: SerialNumberSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(SpotGetSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsId = os
  .route({
    method: 'GET',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Get spot',
    successDescription: 'A JSON object containing the spot',
  })
  .input(z.object({ id: z.string() }))
  .output(SpotGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}',
    tags: ['spots'],
    summary: 'Update existing spot',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSets = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Get spotsets',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(z.object({ id: z.string() }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpotsIdSets = os
  .route({
    method: 'POST',
    path: '/spots/{id}/sets',
    tags: ['spots'],
    summary: 'Create spotset',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpotsIdSetsSetId = os
  .route({
    method: 'GET',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Get spotset',
    successDescription: 'A JSON object containing the spotset',
  })
  .input(z.object({ id: z.string(), setId: z.string() }))
  .output(SpotSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpotsIdSetsSetId = os
  .route({
    method: 'PUT',
    path: '/spots/{id}/sets/{setId}',
    tags: ['spots'],
    summary: 'Update existing spotset',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      setId: z.string(),
      delete: z
        .boolean()
        .meta({
          description:
            'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
        })
        .exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
