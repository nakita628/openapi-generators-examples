import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(ConnectionModelGetSchema))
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
  .input(v.object({ connection_id: v.string() }))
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
  .input(v.object({ connection_id: v.string() }))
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
    v.object({
      connection_id: v.string(),
      event: v.pipe(
        v.picklist([
          'document_predict',
          'document_evaluate',
          'document_text',
          'document_split',
          'document_delete',
        ]),
        v.metadata({ examples: ['document_predict'] }),
      ),
      integration: v.pipe(
        v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
        v.metadata({ examples: ['abcdef123456789abcdef123'] }),
      ),
      routing: v.optional(v.array(RoutingAtomSchema)),
      scope: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
          v.metadata({ examples: ['abcdef123456789abcdef123'] }),
        ),
      ),
      what: v.pipe(
        v.picklist(['original', 'reply_to', 'ready', 'submit']),
        v.metadata({ examples: ['original'] }),
      ),
    }),
  )
  .output(ConnectionModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
