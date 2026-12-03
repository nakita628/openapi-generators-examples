import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['events'],
    summary: 'Get all events',
    successDescription: 'A JSON object containing a list of events',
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
      'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
      'topic.action': EventTopicActionSchema.exactOptional(),
      'topic.resource': IdReadOnlySchema.exactOptional(),
      time_event: TimeExpireSchema.exactOptional(),
      time_expire: TimeExpireSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(EventSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}',
    tags: ['events'],
    summary: 'Get event',
    successDescription: 'A JSON object containing the event',
  })
  .input(z.object({ id: z.string() }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
