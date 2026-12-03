import { os } from '@orpc/server'
import * as z from 'zod'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['events'],
    summary: 'Event List',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jurisdiction: z
        .string()
        .meta({ description: 'Filter by jurisdiction name or ID.' })
        .exactOptional(),
      deleted: z
        .stringbool()
        .default(false)
        .meta({ description: 'Return events marked as deleted?' })
        .exactOptional(),
      before: z
        .string()
        .meta({ description: 'Limit results to those starting before a given datetime.' })
        .exactOptional(),
      after: z
        .string()
        .meta({ description: 'Limit results to those starting before a given datetime.' })
        .exactOptional(),
      require_bills: z
        .stringbool()
        .default(false)
        .meta({ description: 'Limit results to events with associated bills.' })
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional includes for the Event response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{event_id}',
    tags: ['events'],
    summary: 'Event Detail',
    description: 'Get details on a single event by ID.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional includes for the Event response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
