import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
  .output(v.array(SightingSchema))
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
    v.partial(
      v.object({
        values: v.array(AttributeValueSchema),
        timestamp: NullableTimestampSchema,
        filters: AttributeRestSearchFilterSchema,
      }),
    ),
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
  .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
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
  .input(v.object({ sightingId: SightingIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
