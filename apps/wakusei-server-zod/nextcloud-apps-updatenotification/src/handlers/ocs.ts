import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), newVersion: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ missing: z.array(AppSchema), available: z.array(AppSchema) }),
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
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      appId: z.string(),
      version: z.string().nullable().default(null).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ appName: z.string(), content: z.string(), version: z.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
