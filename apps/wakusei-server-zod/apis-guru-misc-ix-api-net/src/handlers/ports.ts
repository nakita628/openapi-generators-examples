import { os } from '@orpc/server'
import * as z from 'zod'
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
      state: z.string().exactOptional(),
      state__is_not: z.string().exactOptional(),
      media_type: z.string().exactOptional(),
      pop: z.string().exactOptional(),
      name: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
      device: z.string().exactOptional(),
      speed: z.string().exactOptional(),
      connection: z.string().exactOptional(),
    }),
  )
  .output(z.array(PortSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsId = os
  .route({
    method: 'GET',
    path: '/ports/{id}',
    tags: ['ports'],
    description: 'Retrieve a port.',
    successDescription: 'Port',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
