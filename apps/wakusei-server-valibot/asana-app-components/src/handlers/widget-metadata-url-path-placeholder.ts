import { os } from '@orpc/server'
import * as v from 'valibot'
import { WidgetMetadataResponseSchema } from '../components'

export const getWidgetMetadataUrlPathPlaceholder = os
  .route({
    method: 'GET',
    path: '/widget_metadata_url_path_placeholder',
    tags: ['Widgets'],
    summary: 'Get widget metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a widget. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png" alt="App components widget metadata request flow"/>\n</a>',
    successDescription: 'Successfully retrieved the metadata for a single widget.',
  })
  .input(
    v.object({
      resource_url: v.string(),
      workspace: v.string(),
      task: v.string(),
      user: v.string(),
      attachment: v.string(),
      expires_at: v.string(),
    }),
  )
  .output(WidgetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
