import { oc } from '@orpc/contract'
import * as z from 'zod'
import { AppSchema, OCSMetaSchema } from './components'

export const contract = {
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion: oc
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
    ),
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId: oc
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
    ),
}
