import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ExternalEventEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ExternalEventEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
