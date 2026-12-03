import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MetroAreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreasId = os
  .route({
    method: 'GET',
    path: '/metro-areas/{id}',
    tags: ['metro-areas'],
    description: 'Get a single MetroArea',
    successDescription: 'List of: MetroArea',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(z.array(MetroAreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
