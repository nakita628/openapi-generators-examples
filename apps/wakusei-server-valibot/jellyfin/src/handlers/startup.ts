import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../components'

export const postStartupComplete = os
  .route({
    method: 'POST',
    path: '/Startup/Complete',
    tags: ['Startup'],
    summary: 'Completes the startup wizard.',
    successStatus: 204,
    successDescription: 'Startup wizard completed.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStartupConfiguration = os
  .route({
    method: 'GET',
    path: '/Startup/Configuration',
    tags: ['Startup'],
    summary: 'Gets the initial startup wizard configuration.',
    deprecated: true,
    successDescription: 'Initial startup wizard configuration retrieved.',
  })
  .output(StartupConfigurationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStartupConfiguration = os
  .route({
    method: 'POST',
    path: '/Startup/Configuration',
    tags: ['Startup'],
    summary: 'Sets the initial startup wizard configuration.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Configuration saved.',
  })
  .input(v.pipe(StartupConfigurationDtoSchema, v.description('The startup configuration DTO.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStartupFirstUser = os
  .route({
    method: 'GET',
    path: '/Startup/FirstUser',
    tags: ['Startup'],
    summary: 'Gets the first user.',
    deprecated: true,
    successDescription: 'Initial user retrieved.',
  })
  .output(StartupUserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStartupRemoteAccess = os
  .route({
    method: 'POST',
    path: '/Startup/RemoteAccess',
    tags: ['Startup'],
    summary: 'Sets remote access and UPnP.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Configuration saved.',
  })
  .input(v.pipe(StartupRemoteAccessDtoSchema, v.description('Startup remote access dto.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStartupUser = os
  .route({
    method: 'GET',
    path: '/Startup/User',
    tags: ['Startup'],
    summary: 'Gets the first user.',
    deprecated: true,
    successDescription: 'Initial user retrieved.',
  })
  .output(StartupUserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStartupUser = os
  .route({
    method: 'POST',
    path: '/Startup/User',
    tags: ['Startup'],
    summary: 'Sets the user name and password.',
    successStatus: 204,
    successDescription: 'Updated user name and password.',
  })
  .input(v.pipe(StartupUserDtoSchema, v.description('The startup user DTO.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
