import { os } from '@orpc/server'
import * as v from 'valibot'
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
      media_type: v.optional(v.string()),
      pop: v.optional(v.string()),
      name: v.optional(v.string()),
      external_ref: v.optional(v.string()),
      device: v.optional(v.string()),
      speed: v.optional(v.string()),
      connection: v.optional(v.string()),
    }),
  )
  .output(v.array(PortSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortsId = os
  .route({
    method: 'GET',
    path: '/ports/{id}',
    tags: ['ports'],
    description: 'Retrieve a port.',
    successDescription: 'Port',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(PortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
