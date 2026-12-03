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
      'Returns the webhook resource or subject types on which webhooks can\nbe registered.\n\nEach resource/subject type contains an `events` link that returns the\npaginated list of specific events each individual subject type can\nemit.\n\nThis endpoint is publicly accessible and does not require\nauthentication or scopes.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events\n\n{\n    "repository": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/repository"\n            }\n        }\n    },\n    "workspace": {\n        "links": {\n            "events": {\n                "href": "https://api.bitbucket.org/2.0/hook_events/workspace"\n            }\n        }\n    }\n}\n```',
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
      'Returns a paginated list of all valid webhook events for the\nspecified entity.\n**The team and user webhooks are deprecated, and you should use workspace instead.\nFor more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).**\n\nThis is public data that does not require any scopes or authentication.\n\nExample:\n\nNOTE: The following example is a truncated response object for the `workspace` `subject_type`.\nWe return the same structure for the other `subject_type` objects.\n\n```\n$ curl https://api.bitbucket.org/2.0/hook_events/workspace\n{\n    "page": 1,\n    "pagelen": 30,\n    "size": 21,\n    "values": [\n        {\n            "category": "Repository",\n            "description": "Whenever a repository push occurs",\n            "event": "repo:push",\n            "label": "Push"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository fork occurs",\n            "event": "repo:fork",\n            "label": "Fork"\n        },\n        {\n            "category": "Repository",\n            "description": "Whenever a repository import occurs",\n            "event": "repo:imported",\n            "label": "Import"\n        },\n        ...\n        {\n            "category":"Pull Request",\n            "label":"Approved",\n            "description":"When someone has approved a pull request",\n            "event":"pullrequest:approved"\n        },\n    ]\n}\n```',
    successDescription: 'A paginated list of webhook types available to subscribe on.',
  })
  .input(v.object({ subject_type: v.picklist(['repository', 'workspace']) }))
  .output(PaginatedHookEventsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
