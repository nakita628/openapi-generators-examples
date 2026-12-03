import { os } from '@orpc/server'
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
    successStatus: 204,
    successDescription: 'Configuration saved.',
  })
  .input(StartupConfigurationDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStartupFirstUser = os
  .route({
    method: 'GET',
    path: '/Startup/FirstUser',
    tags: ['Startup'],
    summary: 'Gets the first user.',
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
    successStatus: 204,
    successDescription: 'Configuration saved.',
  })
  .input(StartupRemoteAccessDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStartupUser = os
  .route({
    method: 'GET',
    path: '/Startup/User',
    tags: ['Startup'],
    summary: 'Gets the first user.',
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
  .input(StartupUserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
