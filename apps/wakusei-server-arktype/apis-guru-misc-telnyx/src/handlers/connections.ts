import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[connection_name][contains]?': type('string'),
      'filter[outbound_voice_profile_id]?': type('string'),
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(type({ 'data?': type(ConnectionSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': ConnectionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
