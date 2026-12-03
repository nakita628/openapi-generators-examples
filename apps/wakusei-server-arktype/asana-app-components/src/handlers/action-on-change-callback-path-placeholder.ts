import { os } from '@orpc/server'
import { ActionFormOnChangeRequestSchema, FormMetadataResponseSchema } from '../components'

export const postActionOnChangeCallbackPathPlaceholder = os
  .route({
    method: 'POST',
    path: '/action.on_change_callback_path_placeholder',
    tags: ['Rule actions'],
    summary: 'On action change callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within an action form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png" alt="App components rule on change request flow"/>\n</a>',
    successDescription: 'Successfully returned the new state of the form.',
  })
  .input(ActionFormOnChangeRequestSchema)
  .output(FormMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
