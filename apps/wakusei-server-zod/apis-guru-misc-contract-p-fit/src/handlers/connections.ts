import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections'],
    summary: 'Get all Connections',
    description:
      'Return the list of set up connections\n\n**Permission required:** edit_integrations',
    successDescription: 'Success',
  })
  .output(z.array(ConnectionModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    tags: ['connections'],
    summary: 'Create connection',
    description:
      'Create a new connection bound to the given scope (can be a project or inbox)\n\n**Permission required:** edit_integrations',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(ConnectionModelPostSchema)
  .output(ConnectionModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}',
    tags: ['connections'],
    summary: 'Get connection',
    description: 'Return the connection attributes\n\n**Permission required:** edit_integrations',
    successDescription: 'Success',
  })
  .input(z.object({ connection_id: z.string() }))
  .output(ConnectionModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{connection_id}',
    tags: ['connections'],
    summary: 'Delete a connection',
    description:
      'Delete the given connection.\n\n**WARNING** This will completely remove the connection, this is not recoverable\n\n**Permission required:** edit_integrations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ connection_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{connection_id}',
    tags: ['connections'],
    summary: 'Update connection',
    description: 'attributes\n\n**Permission required:** edit_integrations',
    successDescription: 'Success',
  })
  .input(
    z.object({
      connection_id: z.string(),
      event: z
        .enum([
          'document_predict',
          'document_evaluate',
          'document_text',
          'document_split',
          'document_delete',
        ])
        .meta({ examples: ['document_predict'] }),
      integration: z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] }),
      routing: z.array(RoutingAtomSchema).exactOptional(),
      scope: z
        .string()
        .regex(/[A-z0-9]/)
        .length(24)
        .meta({ examples: ['abcdef123456789abcdef123'] })
        .exactOptional(),
      what: z.enum(['original', 'reply_to', 'ready', 'submit']).meta({ examples: ['original'] }),
    }),
  )
  .output(ConnectionModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
