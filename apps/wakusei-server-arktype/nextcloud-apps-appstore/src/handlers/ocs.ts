import { os } from '@orpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsAppstoreApiV1AppsCategories = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps/categories',
    tags: ['api'],
    summary: 'Get all available categories',
    description: 'This endpoint requires admin access',
    successDescription: 'The categories were found successfully',
  })
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(type({ id: 'string', displayName: 'string' })).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsAppstoreApiV1Apps = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps',
    tags: ['api'],
    summary: 'Get all available apps',
    description: 'This endpoint requires admin access',
    successDescription: 'The apps were found successfully',
  })
  .input(
    type({
      'details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(
          type({
            id: 'string',
            name: 'string',
            groups: 'string[]',
            internal: 'boolean',
            isCompatible: 'boolean',
            'missingDependencies?': 'string[]',
          }),
        ).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppstoreApiV1AppsEnable = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps/enable',
    tags: ['api'],
    summary: 'Enable one apps',
    description:
      'App will be enabled for specific groups only if $groups is defined\nThis endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App successfully enabled',
  })
  .input(
    type({
      appId: type('string').describe('- The app to enable'),
      'groups?': type('string[]').describe('- The groups to enable the app for'),
      'force?': type('boolean').describe(
        '- Whether to force enable the app even if Nextcloud version requirements are not met',
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ update_required: 'boolean' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppstoreApiV1AppsDisable = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps/disable',
    tags: ['api'],
    summary: 'Disable an app',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App successfully disabled',
  })
  .input(type({ appId: type('string').describe('- The app to disable') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppstoreApiV1AppsUninstall = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall',
    tags: ['api'],
    summary: 'Uninstall an app.',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App successfully uninstalled',
  })
  .input(type({ appId: type('string').describe('- The app to uninstall') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppstoreApiV1AppsUpdate = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/appstore/api/v1/apps/update',
    tags: ['api'],
    summary: 'Update an app',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'App successfully updated',
  })
  .input(type({ appId: type('string').describe('- The app to update') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsAppstoreApiV1BundlesEnable = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/appstore/api/v1/bundles/enable',
    tags: ['api'],
    summary: 'Enable all apps of a bundle',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Bundle successfully enabled',
  })
  .input(type({ bundleId: type('string').describe('- The bundle to enable') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
