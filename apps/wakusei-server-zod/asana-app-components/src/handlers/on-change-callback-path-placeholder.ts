import { os } from '@orpc/server'
import { FormMetadataResponseSchema, FormOnChangeRequestSchema } from '../components'

export const postOnChangeCallbackPathPlaceholder = os
  .route({
    method: 'POST',
    path: '/on_change_callback_path_placeholder',
    tags: ['Modal forms'],
    summary: 'On change callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within a form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png" alt="App components form on change request flow"/>\n</a>',
    successDescription: 'Successfully returned the new state of the form.',
  })
  .input(FormOnChangeRequestSchema)
  .output(FormMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
