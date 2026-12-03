import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(RemoteServerEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(RemoteServerConfigurationFileEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
