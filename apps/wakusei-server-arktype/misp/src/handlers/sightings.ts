import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
  .output(type(SightingSchema).array())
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
    type({
      'values?': type(AttributeValueSchema).array(),
      'timestamp?': NullableTimestampSchema,
      'filters?': AttributeRestSearchFilterSchema,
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
  .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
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
  .input(type({ sightingId: SightingIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
