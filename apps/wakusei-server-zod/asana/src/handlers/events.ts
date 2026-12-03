import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      resource: z.string(),
      sync: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'action',
                'change',
                'change.action',
                'change.added_value',
                'change.field',
                'change.new_value',
                'change.removed_value',
                'created_at',
                'parent',
                'parent.name',
                'resource',
                'resource.name',
                'type',
                'user',
                'user.name',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(EventResponseSchema).exactOptional(),
        sync: z
          .string()
          .meta({
            description: 'A sync token to be used with the next call to the /events endpoint.',
            examples: ['de4774f6915eae04714ca93bb2f5ee81'],
          })
          .exactOptional(),
        has_more: z
          .boolean()
          .meta({
            description: 'Indicates whether there are more events to pull.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The full record for all events that have occurred since the sync token was created.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
