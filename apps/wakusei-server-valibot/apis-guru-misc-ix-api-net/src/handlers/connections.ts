import { os } from '@orpc/server'
import * as v from 'valibot'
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
      state: v.optional(v.string()),
      state__is_not: v.optional(v.string()),
      mode: v.optional(v.string()),
      mode__is_not: v.optional(v.string()),
      name: v.optional(v.string()),
      metro_area_network: v.optional(v.string()),
      pop: v.optional(v.string()),
      facility: v.optional(v.string()),
      external_ref: v.optional(v.string()),
    }),
  )
  .output(v.array(ConnectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['connections'],
    description: 'Read a `connection`.',
    successDescription: 'Connection',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
