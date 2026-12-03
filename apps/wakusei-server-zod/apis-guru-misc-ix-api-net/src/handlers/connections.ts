import { os } from '@orpc/server'
import * as z from 'zod'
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
      mode: z.string().exactOptional(),
      mode__is_not: z.string().exactOptional(),
      name: z.string().exactOptional(),
      metro_area_network: z.string().exactOptional(),
      pop: z.string().exactOptional(),
      facility: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
    }),
  )
  .output(z.array(ConnectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['connections'],
    description: 'Read a `connection`.',
    successDescription: 'Connection',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
