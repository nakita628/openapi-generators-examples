import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.strictObject({
      logo_url: z.string(),
      logo_small_url: z.string(),
      apple_touch_icon_url: z.string(),
      favicon_url: z.string(),
      title: z.string(),
      description: z.string(),
      header_primary_color: z.string(),
      header_background_color: z.string(),
      login_required: z.boolean(),
      locale: z.string(),
      include_in_discourse_discover: z.boolean(),
      mobile_logo_url: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
