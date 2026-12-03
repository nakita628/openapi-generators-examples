import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      resource_url: type('string'),
      workspace: type('string'),
      task: type('string'),
      user: type('string'),
      attachment: type('string'),
      expires_at: type('string'),
    }),
  )
  .output(WidgetMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
