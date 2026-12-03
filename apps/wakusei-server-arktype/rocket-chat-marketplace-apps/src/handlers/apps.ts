import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'totalMarketplaceEnabled?': 'number.integer',
      'totalPrivateEnabled?': 'number.integer',
      'maxMarketplaceApps?': 'number.integer',
      'maxPrivateApps?': 'number.integer',
      'success?': 'boolean',
    }),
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
  .output(type({ 'url?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
