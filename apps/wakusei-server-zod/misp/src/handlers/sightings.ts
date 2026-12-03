import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttributeIdSchema,
  AttributeRestSearchFilterSchema,
  AttributeValueSchema,
  EventIdSchema,
  NullableTimestampSchema,
  SightingIdSchema,
  SightingSchema,
  UUIDSchema,
} from '../components'

export const getSightingsIndexEventId = os
  .route({
    method: 'GET',
    path: '/sightings/index/{eventId}',
    tags: ['Sightings'],
    summary: 'Get sightings by event ID',
    successDescription: 'Get sightings response',
  })
  .input(z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) }))
  .output(z.array(SightingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSightingsAdd = os
  .route({
    method: 'POST',
    path: '/sightings/add',
    tags: ['Sightings'],
    summary: 'Add sightings of a list of values',
    successDescription: 'Add sighting response',
  })
  .input(
    z.object({
      values: z.array(AttributeValueSchema).exactOptional(),
      timestamp: NullableTimestampSchema.exactOptional(),
      filters: AttributeRestSearchFilterSchema.exactOptional(),
    }),
  )
  .output(SightingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSightingsAddAttributeId = os
  .route({
    method: 'POST',
    path: '/sightings/add/{attributeId}',
    tags: ['Sightings'],
    summary: 'Add sighting of an attribute',
    successDescription: 'Add sighting response',
  })
  .input(z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) }))
  .output(SightingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSightingsDeleteSightingId = os
  .route({
    method: 'POST',
    path: '/sightings/delete/{sightingId}',
    tags: ['Sightings'],
    summary: 'Delete sighting',
    successDescription: 'Delete sighting response',
  })
  .input(z.object({ sightingId: SightingIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Sighting successfully deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Sighting successfully deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/sightings/delete/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
