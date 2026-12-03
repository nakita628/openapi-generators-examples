import { os } from '@orpc/server'
import * as v from 'valibot'
import { TypesIdSchema } from '../components'

export const deletePit = os
  .route({
    method: 'DELETE',
    path: '/_pit',
    tags: ['search'],
    summary: 'Close a point in time',
    description:
      'A point in time must be opened explicitly before being used in search requests.\nThe `keep_alive` parameter tells Elasticsearch how long it should persist.\nA point in time is automatically closed when the `keep_alive` period has elapsed.\nHowever, keeping points in time has a cost; close them as soon as they are no longer required for search requests.',
  })
  .input(
    v.object({
      id: v.pipe(
        TypesIdSchema,
        v.description(
          'The ID of the point-in-time.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.',
        ),
      ),
    }),
  )
  .output(
    v.object({
      succeeded: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
        ),
      ),
      num_freed: v.pipe(
        v.number(),
        v.description('The number of search contexts that were successfully closed.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
