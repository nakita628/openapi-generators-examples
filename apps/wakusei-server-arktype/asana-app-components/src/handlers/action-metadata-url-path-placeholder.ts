import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormMetadataResponseSchema } from '../components'

export const getActionMetadataUrlPathPlaceholder = os
  .route({
    method: 'GET',
    path: '/action.metadata_url_path_placeholder',
    tags: ['Rule actions'],
    summary: 'Get action metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen a user has navigated to the [custom rule builder](https://asana.com/guide/help/premium/rules#gl-create-rule) UI and selected a rule action (either through the sidebar or via a rule preset), Asana will make a request to the app to get the configuration form definition for the chosen rule action. This will initiate the flow to configure a new rule action or edit the configuration of an existing rule action. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png" alt="App components rule metadata request flow"/>\n</a>',
    successDescription: 'Successfully retrieved the metadata for a single action.',
  })
  .input(
    type({
      'action?': type('string'),
      action_type: type('string'),
      project: type('string'),
      workspace: type('string'),
      user: type('string'),
      expires_at: type('string'),
    }),
  )
  .output(FormMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
