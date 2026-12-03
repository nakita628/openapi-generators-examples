import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventResponseSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get events on a resource',
    description:
      'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
    successDescription: 'Successfully retrieved events.',
  })
  .input(
    type({
      resource: type('string'),
      'sync?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'action' | 'change' | 'change.action' | 'change.added_value' | 'change.field' | 'change.new_value' | 'change.removed_value' | 'created_at' | 'parent' | 'parent.name' | 'resource' | 'resource.name' | 'type' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({
      'data?': type(EventResponseSchema).array(),
      'sync?': type('string').describe(
        'A sync token to be used with the next call to the /events endpoint.',
      ),
      'has_more?': type('boolean').describe('Indicates whether there are more events to pull.'),
    }).describe(
      'The full record for all events that have occurred since the sync token was created.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
