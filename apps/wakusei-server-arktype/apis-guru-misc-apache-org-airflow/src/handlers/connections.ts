import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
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
  .input(type({ connection_id: type('string') }))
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
  .input(type({ connection_id: type('string') }))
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
    type({
      connection_id: type('string'),
      'update_mask?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
