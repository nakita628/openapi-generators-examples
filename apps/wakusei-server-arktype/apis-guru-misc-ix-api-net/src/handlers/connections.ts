import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectionSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections'],
    description: 'List all `connection`s.',
    successDescription: 'List of: Connection',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('string'),
      'state__is_not?': type('string'),
      'mode?': type('string'),
      'mode__is_not?': type('string'),
      'name?': type('string'),
      'metro_area_network?': type('string'),
      'pop?': type('string'),
      'facility?': type('string'),
      'external_ref?': type('string'),
    }),
  )
  .output(type(ConnectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['connections'],
    description: 'Read a `connection`.',
    successDescription: 'Connection',
  })
  .input(type({ id: type('string').describe('') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
