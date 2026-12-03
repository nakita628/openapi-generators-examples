import { os } from '@orpc/server'
import { AttachedResourceResponseSchema, OnSubmitCallbackRequestSchema } from '../components'

export const postOnSubmitCallbackPathPlaceholder = os
  .route({
    method: 'POST',
    path: '/on_submit_callback_path_placeholder',
    tags: ['Modal forms'],
    summary: 'On submit callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a form is submitted. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png" alt="App components form on submit request flow"/>\n</a>',
    successDescription: 'Successfully attached the resource created by the form.',
  })
  .input(OnSubmitCallbackRequestSchema)
  .output(AttachedResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
