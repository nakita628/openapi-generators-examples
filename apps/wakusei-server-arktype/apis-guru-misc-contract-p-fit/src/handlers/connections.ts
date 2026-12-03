import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(ConnectionModelGetSchema).array())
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
  .input(type({ connection_id: type('string') }))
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
  .input(type({ connection_id: type('string') }))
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
    type({
      connection_id: type('string'),
      event: type(
        "'document_predict' | 'document_evaluate' | 'document_text' | 'document_split' | 'document_delete'",
      ),
      integration: type('string')
        .and(/[A-z0-9]/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      'routing?': type(RoutingAtomSchema).array(),
      'scope?': type('string')
        .and(/[A-z0-9]/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters')),
      what: type("'original' | 'reply_to' | 'ready' | 'submit'"),
    }),
  )
  .output(ConnectionModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
