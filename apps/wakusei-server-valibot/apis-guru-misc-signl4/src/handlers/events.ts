import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EventParameterInfoSchema,
  EventStatusCodesSchema,
  OverviewEventPagedResultsPublicSchema,
  OverviewEventSchema,
  PagedResultsPublicContinuationTokenSchema,
} from '../components'

export const postEventsPaged = os
  .route({
    method: 'POST',
    path: '/events/paged',
    tags: ['Events'],
    summary: 'Get overview event paged.',
    description:
      'Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.',
    successDescription:
      'Returns paged result with found events and continuation token, if database holds more events.',
  })
  .input(
    v.object({
      maxResults: v.optional(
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
      continuationToken: v.optional(PagedResultsPublicContinuationTokenSchema),
      eventStatusCode: v.optional(EventStatusCodesSchema),
      maxCreationDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      minCreationDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      modifiedSince: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      teamId: v.optional(v.nullable(v.string())),
      textToSearch: v.optional(v.nullable(v.string())),
    }),
  )
  .output(OverviewEventPagedResultsPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdOverview = os
  .route({
    method: 'GET',
    path: '/events/{eventId}/overview',
    tags: ['Events'],
    summary: 'Get overview event',
    description: 'Get overview event by id.',
    successDescription: 'Returns overview event with specific id.',
  })
  .input(v.object({ eventId: v.string() }))
  .output(OverviewEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdParameters = os
  .route({
    method: 'GET',
    path: '/events/{eventId}/parameters',
    tags: ['Events'],
    summary: 'Get event parameters',
    description: 'Get parameters of an event by id.',
    successDescription: 'Success',
  })
  .input(v.object({ eventId: v.string() }))
  .output(v.array(EventParameterInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
