import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      orgID: z.string(),
      name: z.string().exactOptional(),
      remoteURL: z.url().exactOptional(),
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
  .input(z.object({ remoteID: z.string() }))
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
  .input(z.object({ remoteID: z.string() }))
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
    z.object({
      remoteID: z.string(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      remoteURL: z.url().exactOptional(),
      remoteAPIToken: z.string().exactOptional(),
      remoteOrgID: z.string().exactOptional(),
      allowInsecureTLS: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(RemoteConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
