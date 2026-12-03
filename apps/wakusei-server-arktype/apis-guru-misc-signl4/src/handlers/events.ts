import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'continuationToken?': PagedResultsPublicContinuationTokenSchema,
      'eventStatusCode?': EventStatusCodesSchema,
      'maxCreationDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'minCreationDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'modifiedSince?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'teamId?': type('string | null'),
      'textToSearch?': type('string | null'),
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
  .input(type({ eventId: type('string') }))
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
  .input(type({ eventId: type('string') }))
  .output(type(EventParameterInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
