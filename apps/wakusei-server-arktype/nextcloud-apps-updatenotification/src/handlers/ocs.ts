import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ apiVersion: type("'v1'"), newVersion: type('string') }))
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ missing: type(AppSchema).array(), available: type(AppSchema).array() }),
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
    type({ apiVersion: type("'v1'"), appId: type('string'), 'version?': type('string | null') }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ appName: 'string', content: 'string', version: 'string' }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
