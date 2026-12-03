import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAppsCount = os
  .route({
    method: 'GET',
    path: '/apps/count',
    tags: ['Manage Apps'],
    summary: 'Get Apps Count',
    description:
      'Get a total count of apps in your workspace including private and public apps.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.0.0     | Added       |',
  })
  .output(
    v.partial(
      v.object({
        totalMarketplaceEnabled: v.pipe(v.number(), v.integer()),
        totalPrivateEnabled: v.pipe(v.number(), v.integer()),
        maxMarketplaceApps: v.pipe(v.number(), v.integer()),
        maxPrivateApps: v.pipe(v.number(), v.integer()),
        success: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsBuildExternalAppRequest = os
  .route({
    method: 'GET',
    path: '/apps/buildExternalAppRequest',
    tags: ['Manage Apps'],
    summary: 'Generate External App Request Form',
    description:
      'Build an external app request form. This endpoint returns a link that workspace users can use to request an app externally without being in Rocket.Chat. ',
  })
  .output(v.partial(v.object({ url: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
