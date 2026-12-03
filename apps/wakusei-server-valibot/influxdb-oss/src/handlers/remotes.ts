import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
} from '../components'

export const getRemotes = os
  .route({
    method: 'GET',
    path: '/remotes',
    tags: ['RemoteConnections'],
    summary: 'List all remote connections',
    successDescription: 'List of remote connections',
  })
  .input(
    v.object({
      orgID: v.string(),
      name: v.optional(v.string()),
      remoteURL: v.optional(v.pipe(v.string(), v.url())),
    }),
  )
  .output(RemoteConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRemotes = os
  .route({
    method: 'POST',
    path: '/remotes',
    tags: ['RemoteConnections'],
    summary: 'Register a new remote connection',
    successStatus: 201,
    successDescription: 'Remote connection saved',
  })
  .input(RemoteConnectionCreationRequestSchema)
  .output(RemoteConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRemotesRemoteID = os
  .route({
    method: 'GET',
    path: '/remotes/{remoteID}',
    tags: ['RemoteConnections'],
    summary: 'Retrieve a remote connection',
    successDescription: 'Remote connection',
  })
  .input(v.object({ remoteID: v.string() }))
  .output(RemoteConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRemotesRemoteID = os
  .route({
    method: 'DELETE',
    path: '/remotes/{remoteID}',
    tags: ['RemoteConnections'],
    summary: 'Delete a remote connection',
    successStatus: 204,
    successDescription: 'Remote connection info deleted.',
  })
  .input(v.object({ remoteID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRemotesRemoteID = os
  .route({
    method: 'PATCH',
    path: '/remotes/{remoteID}',
    tags: ['RemoteConnections'],
    summary: 'Update a remote connection',
    successDescription: 'Updated information saved',
  })
  .input(
    v.object({
      remoteID: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      remoteURL: v.optional(v.pipe(v.string(), v.url())),
      remoteAPIToken: v.optional(v.string()),
      remoteOrgID: v.optional(v.string()),
      allowInsecureTLS: v.optional(v.optional(v.boolean(), false)),
    }),
  )
  .output(RemoteConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
