import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
    }),
  )
  .output(v.array(MetroAreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreasId = os
  .route({
    method: 'GET',
    path: '/metro-areas/{id}',
    tags: ['metro-areas'],
    description: 'Get a single MetroArea',
    successDescription: 'List of: MetroArea',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(v.array(MetroAreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
