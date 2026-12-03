import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LicenseKeyDtoSchema,
  ServerAboutResponseDtoSchema,
  ServerApkLinksDtoSchema,
  ServerConfigDtoSchema,
  ServerFeaturesDtoSchema,
  ServerMediaTypesResponseDtoSchema,
  ServerPingResponseSchema,
  ServerStatsResponseDtoSchema,
  ServerStorageResponseDtoSchema,
  ServerVersionHistoryResponseDtoSchema,
  ServerVersionResponseDtoSchema,
  UserLicenseSchema,
  VersionCheckStateResponseDtoSchema,
} from '../components'

export const getServerAbout = os
  .route({
    method: 'GET',
    path: '/server/about',
    tags: ['Server'],
    summary: 'Get server information',
    description: 'Retrieve a list of information about the server.',
  })
  .output(ServerAboutResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerApkLinks = os
  .route({
    method: 'GET',
    path: '/server/apk-links',
    tags: ['Server'],
    summary: 'Get APK links',
    description: 'Retrieve links to the APKs for the current server version.',
  })
  .output(ServerApkLinksDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerConfig = os
  .route({
    method: 'GET',
    path: '/server/config',
    tags: ['Server', 'Deprecated'],
    summary: 'Get config',
    description: 'Retrieve the current server configuration.',
    deprecated: true,
  })
  .output(ServerConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerFeatures = os
  .route({
    method: 'GET',
    path: '/server/features',
    tags: ['Server', 'Deprecated'],
    summary: 'Get features',
    description: 'Retrieve available features supported by this server.',
    deprecated: true,
  })
  .output(ServerFeaturesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerLicense = os
  .route({
    method: 'GET',
    path: '/server/license',
    tags: ['Server'],
    summary: 'Get product key',
    description:
      'Retrieve information about whether the server currently has a product key registered.',
  })
  .output(UserLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServerLicense = os
  .route({
    method: 'PUT',
    path: '/server/license',
    tags: ['Server'],
    summary: 'Set server product key',
    description: 'Validate and set the server product key if successful.',
  })
  .input(LicenseKeyDtoSchema)
  .output(UserLicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServerLicense = os
  .route({
    method: 'DELETE',
    path: '/server/license',
    tags: ['Server'],
    summary: 'Delete server product key',
    description: 'Delete the currently set server product key.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerMediaTypes = os
  .route({
    method: 'GET',
    path: '/server/media-types',
    tags: ['Server'],
    summary: 'Get supported media types',
    description: 'Retrieve all media types supported by the server.',
  })
  .output(ServerMediaTypesResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerPing = os
  .route({
    method: 'GET',
    path: '/server/ping',
    tags: ['Server'],
    summary: 'Ping',
    description: 'Pong',
  })
  .output(ServerPingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerStatistics = os
  .route({
    method: 'GET',
    path: '/server/statistics',
    tags: ['Server'],
    summary: 'Get statistics',
    description: 'Retrieve statistics about the entire Immich instance such as asset counts.',
  })
  .output(ServerStatsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerStorage = os
  .route({
    method: 'GET',
    path: '/server/storage',
    tags: ['Server'],
    summary: 'Get storage',
    description: 'Retrieve the current storage utilization information of the server.',
  })
  .output(ServerStorageResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerVersion = os
  .route({
    method: 'GET',
    path: '/server/version',
    tags: ['Server'],
    summary: 'Get server version',
    description: 'Retrieve the current server version in semantic versioning (semver) format.',
  })
  .output(ServerVersionResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerVersionCheck = os
  .route({
    method: 'GET',
    path: '/server/version-check',
    tags: ['Server'],
    summary: 'Get version check status',
    description: 'Retrieve information about the last time the version check ran.',
  })
  .output(VersionCheckStateResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServerVersionHistory = os
  .route({
    method: 'GET',
    path: '/server/version-history',
    tags: ['Server'],
    summary: 'Get version history',
    description: 'Retrieve a list of past versions the server has been on.',
  })
  .output(type(ServerVersionHistoryResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
