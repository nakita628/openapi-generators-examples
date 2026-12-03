import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginatedHookEventsSchema, SubjectTypesSchema } from '../components'

export const getHookEvents = os
  .route({
    method: 'GET',
    path: '/hook_events',
    tags: ['Webhooks'],
    summary: 'Get a webhook resource',
    description:
      'Returns the webhook resource or subject types on which webhooks can be registered.\nEach resource/subject type contains an `events` link that returns the paginated list of specific events each individual subject type can emit.\nThis endpoint is publicly accessible and does not require authentication or scopes.',
    successDescription:
      'A mapping of resource/subject types pointing to their individual event types.',
  })
  .output(SubjectTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHookEventsSubjectType = os
  .route({
    method: 'GET',
    path: '/hook_events/{subject_type}',
    tags: ['Webhooks'],
    summary: 'List subscribable webhook types',
    description:
      'Returns a paginated list of all valid webhook events for the specified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\nThis is public data that does not require any scopes or authentication.\nNOTE: The example response is a truncated response object for the `workspace` `subject_type`. We return the same structure for the other `subject_type` objects.',
    successDescription: 'A paginated list of webhook types available to subscribe on.',
  })
  .input(v.object({ subject_type: v.picklist(['repository', 'workspace']) }))
  .output(PaginatedHookEventsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
