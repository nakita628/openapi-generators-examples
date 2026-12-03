import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchPortalEntrySchema,
  FlagResponseSchema,
  FlagsForAppResponseSchema,
  PortalFlagStateBatchResponseSchema,
  PortalFlagStateResponseSchema,
} from '../components'

export const getFeatureFlags202609AppIdFlagsAll = os
  .route({
    method: 'GET',
    path: '/feature-flags/2026-09/{appId}/flags/all',
    tags: ['Basic'],
    summary: 'List Flags',
    description:
      "Retrieve all feature flags associated with a specific application in your HubSpot account. This endpoint is useful for developers who need to manage or audit feature flags for their applications. It requires the application ID to identify which application's flags to list.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(FlagsForAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFlags202609AppIdFlagsFlagName = os
  .route({
    method: 'GET',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}',
    tags: ['Basic'],
    summary: "Retrieve an app's feature flags",
    description:
      "Retrieve the current status of the app's feature flags. No request body is included.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
    }),
  )
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeatureFlags202609AppIdFlagsFlagName = os
  .route({
    method: 'PUT',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}',
    tags: ['Basic'],
    summary: "Set an app's feature flag",
    description:
      "Set a feature flag for an app. For example, update the `hs-hide-crm-cards` flag's `defaultState` to `ON` to hide classic CRM cards from new installs.",
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      defaultState: type("'ABSENT' | 'OFF' | 'ON'").describe(
        'The state that the flag should have if there are no overrides for a particular portal',
      ),
      'overrideState?': type("'ABSENT' | 'OFF' | 'ON'").describe(
        'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
      ),
    }),
  )
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeatureFlags202609AppIdFlagsFlagName = os
  .route({
    method: 'DELETE',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}',
    tags: ['Basic'],
    summary: "Delete an app's feature flag",
    description:
      'Delete a feature flag in an app.  For example, delete the `hs-release-app-cards` flag after all accounts have been migrated.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
    }),
  )
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFlags202609AppIdFlagsFlagNamePortals = os
  .route({
    method: 'GET',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals',
    tags: ['Basic'],
    summary: 'Retrieve accounts with a set flag state',
    description:
      'Retrieve a list of HubSpot accounts with an account-level flag setting for the specified app. No request body is included.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startPortalId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PortalFlagStateBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete = os
  .route({
    method: 'POST',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/delete',
    tags: ['Batch'],
    summary: 'Batch delete account flag state',
    description:
      'Delete an account-level flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      portalIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
        .array()
        .describe(
          'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
        ),
    }),
  )
  .output(PortalFlagStateBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert = os
  .route({
    method: 'POST',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/upsert',
    tags: ['Batch'],
    summary: 'Batch set account flag state',
    description:
      'Set the portal flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      portalStates: type(BatchPortalEntrySchema)
        .array()
        .describe(
          'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
        ),
    }),
  )
  .output(PortalFlagStateBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId = os
  .route({
    method: 'GET',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    tags: ['Basic'],
    summary: 'Retrieve account flag state',
    description: 'Retrieve the account-level flag state of a specific HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      portalId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PortalFlagStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId = os
  .route({
    method: 'PUT',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    tags: ['Basic'],
    summary: 'Set an account flag state',
    description: 'Specify an account-level flag state for a specific HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      portalId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagState: type("'ABSENT' | 'OFF' | 'ON'").describe(
        'The state that the given flag should be in for this portal',
      ),
    }),
  )
  .output(PortalFlagStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId = os
  .route({
    method: 'DELETE',
    path: '/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
    tags: ['Basic'],
    summary: 'Delete an account flag state',
    description:
      'Delete an account-level flag state for a specific HubSpot account. No request body is included.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      flagName: type('string'),
      portalId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PortalFlagStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
