import { os } from '@orpc/server'
import * as z from 'zod'
import { ChangeEventSchema } from '../components'

export const getChangeEvents = os
  .route({
    method: 'GET',
    path: '/change_events',
    tags: ['Change Events'],
    summary: 'List Change Events',
    description:
      'List all of the existing Change Events.\n\nScoped OAuth requires: `change_events.read`\n',
    successDescription: 'The array of Change Events returned by the query.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'integration_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      since: z.iso
        .datetime({ offset: true })
        .regex(/YYYY-MM-DDThh:mm:ssZ/)
        .exactOptional(),
      until: z.iso
        .datetime({ offset: true })
        .regex(/YYYY-MM-DDThh:mm:ssZ/)
        .exactOptional(),
    }),
  )
  .output(z.object({ change_events: z.array(ChangeEventSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChangeEvents = os
  .route({
    method: 'POST',
    path: '/change_events',
    tags: ['Change Events'],
    summary: 'Create a Change Event',
    description:
      'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
    successStatus: 202,
    successDescription:
      'See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api) in the V2 Events API reference.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChangeEventsId = os
  .route({
    method: 'GET',
    path: '/change_events/{id}',
    tags: ['Change Events'],
    summary: 'Get a Change Event',
    description:
      'Get details about an existing Change Event.\n\nScoped OAuth requires: `change_events.read`\n',
    successDescription: 'The Change Event requested.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ change_event: ChangeEventSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChangeEventsId = os
  .route({
    method: 'PUT',
    path: '/change_events/{id}',
    tags: ['Change Events'],
    summary: 'Update a Change Event',
    description:
      'Update an existing Change Event\n\nScoped OAuth requires: `change_events.write`\n',
    successDescription: 'The Change Event that was updated.',
  })
  .input(z.object({ id: z.string(), change_event: ChangeEventSchema }))
  .output(z.object({ change_event: ChangeEventSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
