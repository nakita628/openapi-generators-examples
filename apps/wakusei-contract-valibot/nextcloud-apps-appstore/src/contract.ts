import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { OCSMetaSchema } from './components'

export const contract = {
  getOcsV2PhpAppsAppstoreApiV1AppsCategories: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/appstore/api/v1/apps/categories',
      tags: ['api'],
      summary: 'Get all available categories',
      description: 'This endpoint requires admin access',
      successDescription: 'The categories were found successfully',
    })
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(v.object({ id: v.string(), displayName: v.string() })),
        }),
      }),
    ),
  getOcsV2PhpAppsAppstoreApiV1Apps: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/appstore/api/v1/apps',
      tags: ['api'],
      summary: 'Get all available apps',
      description: 'This endpoint requires admin access',
      successDescription: 'The apps were found successfully',
    })
    .input(
      v.object({
        details: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(
            v.object({
              id: v.string(),
              name: v.string(),
              groups: v.array(v.string()),
              internal: v.boolean(),
              isCompatible: v.boolean(),
              missingDependencies: v.optional(v.array(v.string())),
            }),
          ),
        }),
      }),
    ),
  postOcsV2PhpAppsAppstoreApiV1AppsEnable: oc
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
      v.object({
        appId: v.pipe(v.string(), v.description('- The app to enable')),
        groups: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('- The groups to enable the app for'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '- Whether to force enable the app even if Nextcloud version requirements are not met',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ update_required: v.boolean() }) }),
      }),
    ),
  postOcsV2PhpAppsAppstoreApiV1AppsDisable: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/appstore/api/v1/apps/disable',
      tags: ['api'],
      summary: 'Disable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      successDescription: 'App successfully disabled',
    })
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to disable')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) })),
  postOcsV2PhpAppsAppstoreApiV1AppsUninstall: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall',
      tags: ['api'],
      summary: 'Uninstall an app.',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      successDescription: 'App successfully uninstalled',
    })
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to uninstall')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) })),
  postOcsV2PhpAppsAppstoreApiV1AppsUpdate: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/appstore/api/v1/apps/update',
      tags: ['api'],
      summary: 'Update an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      successDescription: 'App successfully updated',
    })
    .input(v.object({ appId: v.pipe(v.string(), v.description('- The app to update')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) })),
  postOcsV2PhpAppsAppstoreApiV1BundlesEnable: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/appstore/api/v1/bundles/enable',
      tags: ['api'],
      summary: 'Enable all apps of a bundle',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      successDescription: 'Bundle successfully enabled',
    })
    .input(v.object({ bundleId: v.pipe(v.string(), v.description('- The bundle to enable')) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) })),
}
