import { os } from '@orpc/server'
import { RanActionResponseSchema, RunActionRequestSchema } from '../components'

export const postRunActionUrlPathPlaceholder = os
  .route({
    method: 'POST',
    path: '/run_action_url_path_placeholder',
    tags: ['Rule actions'],
    summary: 'Run action',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe request made when an action is triggered. Rule actions in rules containing a "Task added to this project" trigger have a 2 minute delay for newly created tasks in that project. This is to provide time for the creating user to fill out task details (name, description, etc.) before the rule action is triggered.\n\nAn app server must be hosted in order for rule actions to function. For a brief list of popular hosting options, see [hosting](/docs/hosting). <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/89ac88743dd7446b7ae94ba88937349cdc50f70f/ac-rule-run-action.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/89ac88743dd7446b7ae94ba88937349cdc50f70f/ac-rule-run-action.png" alt="App components rule run action request flow"/>\n</a>',
    successDescription: 'Successfully attached the resource created by the form.',
  })
  .input(RunActionRequestSchema)
  .output(RanActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
