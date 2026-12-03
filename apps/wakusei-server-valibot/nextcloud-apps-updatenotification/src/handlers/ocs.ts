import { os } from '@orpc/server'
import * as v from 'valibot'
import { AppSchema, OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/updatenotification/api/{apiVersion}/applist/{newVersion}',
    tags: ['api'],
    summary: 'List available updates for apps',
    description: 'This endpoint requires admin access',
    successDescription: 'Apps returned',
  })
  .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1'), newVersion: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ missing: v.array(AppSchema), available: v.array(AppSchema) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/updatenotification/api/{apiVersion}/changelog/{appId}',
    tags: ['api'],
    summary: 'Get changelog entry for an app',
    description: 'This endpoint requires admin access',
    successDescription: 'Changelog entry returned',
  })
  .input(
    v.object({
      apiVersion: v.optional(v.literal('v1'), 'v1'),
      appId: v.string(),
      version: v.optional(v.optional(v.nullable(v.string()), null)),
    }),
  )
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ appName: v.string(), content: v.string(), version: v.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
