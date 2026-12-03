import { os } from '@orpc/server'
import { type } from 'arktype'
import { PortSchema } from '../components'

export const getPorts = os
  .route({
    method: 'GET',
    path: '/ports',
    tags: ['ports'],
    description: 'List all ports.',
    successDescription: 'List of: Port',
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
      'media_type?': type('string'),
      'pop?': type('string'),
      'name?': type('string'),
      'external_ref?': type('string'),
      'device?': type('string'),
      'speed?': type('string'),
      'connection?': type('string'),
    }),
  )
  .output(type(PortSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsId = os
  .route({
    method: 'GET',
    path: '/ports/{id}',
    tags: ['ports'],
    description: 'Retrieve a port.',
    successDescription: 'Port',
  })
  .input(type({ id: type('string').describe('') }))
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
