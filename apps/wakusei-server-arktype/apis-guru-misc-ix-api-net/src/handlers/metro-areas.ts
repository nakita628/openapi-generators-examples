import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetroAreaSchema } from '../components'

export const getMetroAreas = os
  .route({
    method: 'GET',
    path: '/metro-areas',
    tags: ['metro-areas'],
    description: 'List all MetroAreas',
    successDescription: 'List of: MetroArea',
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
    }),
  )
  .output(type(MetroAreaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreasId = os
  .route({
    method: 'GET',
    path: '/metro-areas/{id}',
    tags: ['metro-areas'],
    description: 'Get a single MetroArea',
    successDescription: 'List of: MetroArea',
  })
  .input(type({ id: type('string').describe('') }))
  .output(type(MetroAreaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
