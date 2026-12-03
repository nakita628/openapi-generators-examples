import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
      eventStatusCode: EventStatusCodesSchema.exactOptional(),
      maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      teamId: z.string().nullable().exactOptional(),
      textToSearch: z.string().nullable().exactOptional(),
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
  .input(z.object({ eventId: z.string() }))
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
  .input(z.object({ eventId: z.string() }))
  .output(z.array(EventParameterInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
