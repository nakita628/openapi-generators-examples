import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'integration_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(/YYYY-MM-DDThh:mm:ssZ/),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(/YYYY-MM-DDThh:mm:ssZ/),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ change_events: v.array(ChangeEventSchema) })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ change_event: ChangeEventSchema })))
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
  .input(v.object({ id: v.string(), change_event: ChangeEventSchema }))
  .output(v.partial(v.object({ change_event: ChangeEventSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
