import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormMetadataResponseSchema } from '../components'

export const getFormMetadataUrlPathPlaceholder = os
  .route({
    method: 'GET',
    path: '/form_metadata_url_path_placeholder',
    tags: ['Modal forms'],
    summary: 'Get form metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a form. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png" alt="App components form metadata request flow"/>\n</a>',
    successDescription: 'Successfully retrieved the metadata for a single form.',
  })
  .input(
    type({
      workspace: type('string'),
      task: type('string'),
      user: type('string'),
      expires_at: type('string'),
    }),
  )
  .output(FormMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
