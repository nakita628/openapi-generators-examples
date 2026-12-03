import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnectionSchema, PaginationMetaSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connections'],
    summary: 'List connections',
    description: 'Returns a list of your connections irrespective of type.',
    successDescription: 'Successful response with a list of connections.',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[connection_name][contains]': v.optional(v.string()),
      'filter[outbound_voice_profile_id]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ConnectionSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['Connections'],
    summary: 'Retrieve a connection',
    description:
      'Retrieves the high-level details of an existing connection. To retrieve specific authentication information, use the endpoint for the specific connection type.',
    successDescription: 'Successful response with details about a connection.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: ConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
