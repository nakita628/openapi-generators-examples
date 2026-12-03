import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.strictObject({
      logo_url: v.string(),
      logo_small_url: v.string(),
      apple_touch_icon_url: v.string(),
      favicon_url: v.string(),
      title: v.string(),
      description: v.string(),
      header_primary_color: v.string(),
      header_background_color: v.string(),
      login_required: v.boolean(),
      locale: v.string(),
      include_in_discourse_discover: v.boolean(),
      mobile_logo_url: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
