import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnectionCollectionSchema, ConnectionSchema, ConnectionTestSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connection'],
    summary: 'List connections',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
    }),
  )
  .output(ConnectionCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    tags: ['Connection'],
    summary: 'Create a connection',
    successDescription: 'Success.',
  })
  .input(ConnectionSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsTest = os
  .route({
    method: 'POST',
    path: '/connections/test',
    tags: ['Connection'],
    summary: 'Test a connection',
    description: 'Test a connection.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(ConnectionSchema)
  .output(ConnectionTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Get a connection',
    successDescription: 'Success.',
  })
  .input(v.object({ connection_id: v.string() }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Delete a connection',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(v.object({ connection_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Update a connection',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      connection_id: v.string(),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
