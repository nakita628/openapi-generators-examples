import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSiteBasicInfoJson = os
  .route({
    method: 'GET',
    path: '/site/basic-info.json',
    tags: ['Site'],
    summary: 'Get site basic info',
    description: 'Can be used to fetch basic info about a site',
    successDescription: 'success response',
  })
  .output(
    type({
      logo_url: 'string',
      logo_small_url: 'string',
      apple_touch_icon_url: 'string',
      favicon_url: 'string',
      title: 'string',
      description: 'string',
      header_primary_color: 'string',
      header_background_color: 'string',
      login_required: 'boolean',
      locale: 'string',
      include_in_discourse_discover: 'boolean',
      mobile_logo_url: 'string',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
