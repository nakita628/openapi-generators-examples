import { os } from '@orpc/server'
import * as v from 'valibot'
import { ExternalEventEntitySchema } from '../components'

export const getExternalEvents = os
  .route({
    method: 'GET',
    path: '/external_events',
    tags: ['external_events'],
    summary: 'List External Events',
    description: 'List External Events',
    successDescription: 'A list of ExternalEvents objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(ExternalEventEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalEvents = os
  .route({
    method: 'POST',
    path: '/external_events',
    tags: ['external_events'],
    summary: 'Create External Event',
    description: 'Create External Event',
    successStatus: 201,
    successDescription: 'The ExternalEvents object.',
  })
  .output(ExternalEventEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalEventsId = os
  .route({
    method: 'GET',
    path: '/external_events/{id}',
    tags: ['external_events'],
    summary: 'Show External Event',
    description: 'Show External Event',
    successDescription: 'The ExternalEvents object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ExternalEventEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
