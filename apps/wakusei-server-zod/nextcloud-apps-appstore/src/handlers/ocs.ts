import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.array(z.object({ id: z.string(), displayName: z.string() })),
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
  .input(z.object({ details: z.stringbool().default(false).exactOptional() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            groups: z.array(z.string()),
            internal: z.boolean(),
            isCompatible: z.boolean(),
            missingDependencies: z.array(z.string()).exactOptional(),
          }),
        ),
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
    z.object({
      appId: z.string().meta({ description: '- The app to enable' }),
      groups: z
        .array(z.string())
        .default([])
        .meta({ description: '- The groups to enable the app for' })
        .exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({
          description:
            '- Whether to force enable the app even if Nextcloud version requirements are not met',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ update_required: z.boolean() }) }),
    }),
  )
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
  .input(z.object({ appId: z.string().meta({ description: '- The app to disable' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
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
  .input(z.object({ appId: z.string().meta({ description: '- The app to uninstall' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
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
  .input(z.object({ appId: z.string().meta({ description: '- The app to update' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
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
  .input(z.object({ bundleId: z.string().meta({ description: '- The bundle to enable' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
