import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomSchema,
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

export const getLocations = os
  .route({
    method: 'GET',
    path: '/locations',
    tags: ['locations'],
    summary: 'Get all locations',
    successDescription: 'A JSON object containing a list of locations',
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
      label: LabelSchema.exactOptional(),
      metadata: z.string().exactOptional(),
      text: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(LocationSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocations = os
  .route({
    method: 'POST',
    path: '/locations',
    tags: ['locations'],
    summary: 'Create location',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(LocationSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsId = os
  .route({
    method: 'GET',
    path: '/locations/{id}',
    tags: ['locations'],
    summary: 'Get location',
    successDescription: 'A JSON object containing the location',
  })
  .input(z.object({ id: z.string() }))
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocationsId = os
  .route({
    method: 'PUT',
    path: '/locations/{id}',
    tags: ['locations'],
    summary: 'Update existing location',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      custom: CustomSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      url: UrlSchema.exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsId = os
  .route({
    method: 'DELETE',
    path: '/locations/{id}',
    tags: ['locations'],
    summary: 'Delete location',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
