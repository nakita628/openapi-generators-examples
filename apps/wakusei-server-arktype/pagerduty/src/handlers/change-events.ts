import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'integration_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(/YYYY-MM-DDThh:mm:ssZ/),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(/YYYY-MM-DDThh:mm:ssZ/),
    }),
  )
  .output(type({ 'change_events?': type(ChangeEventSchema).array() }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'change_event?': ChangeEventSchema }))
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
  .input(type({ id: type('string'), change_event: ChangeEventSchema }))
  .output(type({ 'change_event?': ChangeEventSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
