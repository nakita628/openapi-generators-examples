import { os } from '@orpc/server'
import * as z from 'zod'
import { RemoteServerConfigurationFileEntitySchema, RemoteServerEntitySchema } from '../components'

export const getRemoteServers = os
  .route({
    method: 'GET',
    path: '/remote_servers',
    tags: ['remote_servers'],
    summary: 'List Remote Servers',
    description: 'List Remote Servers',
    successDescription: 'A list of RemoteServers objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RemoteServerEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRemoteServers = os
  .route({
    method: 'POST',
    path: '/remote_servers',
    tags: ['remote_servers'],
    summary: 'Create Remote Server',
    description: 'Create Remote Server',
    successStatus: 201,
    successDescription: 'The RemoteServers object.',
  })
  .output(RemoteServerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRemoteServersId = os
  .route({
    method: 'GET',
    path: '/remote_servers/{id}',
    tags: ['remote_servers'],
    summary: 'Show Remote Server',
    description: 'Show Remote Server',
    successDescription: 'The RemoteServers object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RemoteServerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRemoteServersId = os
  .route({
    method: 'DELETE',
    path: '/remote_servers/{id}',
    tags: ['remote_servers'],
    summary: 'Delete Remote Server',
    description: 'Delete Remote Server',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRemoteServersId = os
  .route({
    method: 'PATCH',
    path: '/remote_servers/{id}',
    tags: ['remote_servers'],
    summary: 'Update Remote Server',
    description: 'Update Remote Server',
    successDescription: 'The RemoteServers object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RemoteServerEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRemoteServersIdConfigurationFile = os
  .route({
    method: 'GET',
    path: '/remote_servers/{id}/configuration_file',
    tags: ['remote_servers'],
    summary:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
    description:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
    successDescription: 'The RemoteServers object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RemoteServerConfigurationFileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRemoteServersIdConfigurationFile = os
  .route({
    method: 'POST',
    path: '/remote_servers/{id}/configuration_file',
    tags: ['remote_servers'],
    summary:
      'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
    description:
      'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
    successStatus: 201,
    successDescription: 'The RemoteServers object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(RemoteServerConfigurationFileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
