import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectionCollectionSchema, ConnectionSchema, ConnectionTestSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connection'],
    summary: 'List connections',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(ConnectionCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    tags: ['Connection'],
    summary: 'Create a connection',
    successDescription: 'Success.',
  })
  .input(ConnectionSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsTest = os
  .route({
    method: 'POST',
    path: '/connections/test',
    tags: ['Connection'],
    summary: 'Test a connection',
    description: 'Test a connection.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(ConnectionSchema)
  .output(ConnectionTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Get a connection',
    successDescription: 'Success.',
  })
  .input(z.object({ connection_id: z.string() }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Delete a connection',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(z.object({ connection_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{connection_id}',
    tags: ['Connection'],
    summary: 'Update a connection',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      connection_id: z.string(),
      update_mask: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
