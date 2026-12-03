import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FolderSchema,
  ResponsePaginationSchema,
  WebhookV2EventSchema,
  WebhookV2RequestSchema,
  WebhookV2Schema,
  WebhookV2StatusSchema,
} from '../components'

export const getV2TeamsTeamIdFolders = os
  .route({
    method: 'GET',
    path: '/v2/teams/{team_id}/folders',
    tags: ['Folders'],
    summary: 'Get top-level folders in a team',
    description:
      'Get a list of the top-level folders (previously called "projects") within the specified team. Subfolders can be traversed with the GET /v2/folders/{folder_id}/folders endpoint. It is not possible to programmatically obtain team IDs. To obtain a team ID, navigate to the team page in the Figma file browser. The team ID is present in the URL after the word team. For example, in `https://www.figma.com/files/181033233908053158/team/1535685101263221741`, the team ID is `1535685101263221741`.',
    successDescription: 'Response from the GET /v2/teams/{team_id}/folders endpoint.',
  })
  .input(v.object({ team_id: v.string() }))
  .output(
    v.object({
      name: v.pipe(v.string(), v.description("The team's name.")),
      folders: v.pipe(
        v.array(FolderSchema),
        v.description(
          "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FoldersFolderIdFolders = os
  .route({
    method: 'GET',
    path: '/v2/folders/{folder_id}/folders',
    tags: ['Folders'],
    summary: 'Get subfolders in a folder',
    description: 'Get a list of the direct subfolders within the specified folder.',
    successDescription: 'Response from the GET /v2/folders/{folder_id}/folders endpoint.',
  })
  .input(v.object({ folder_id: v.string() }))
  .output(
    v.object({
      name: v.pipe(v.string(), v.description("The parent folder's name.")),
      folders: v.pipe(
        v.array(FolderSchema),
        v.description(
          "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FoldersFolderIdFiles = os
  .route({
    method: 'GET',
    path: '/v2/folders/{folder_id}/files',
    tags: ['Folders'],
    summary: 'Get files in a folder',
    description: 'Get a list of the files directly within the specified folder.',
    successDescription: 'Response from the GET /v2/folders/{folder_id}/files endpoint.',
  })
  .input(
    v.object({
      folder_id: v.string(),
      branch_data: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      name: v.pipe(v.string(), v.description("The folder's name.")),
      files: v.pipe(
        v.array(
          v.object({
            key: v.pipe(v.string(), v.description("The file's key.")),
            name: v.pipe(v.string(), v.description("The file's name.")),
            thumbnail_url: v.optional(
              v.pipe(v.string(), v.description("The file's thumbnail URL.")),
            ),
            last_modified: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC ISO 8601 time at which the file was last modified.'),
            ),
            branches: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    key: v.pipe(v.string(), v.description("The branch's file key.")),
                    name: v.pipe(v.string(), v.description("The branch's name.")),
                    thumbnail_url: v.optional(
                      v.pipe(v.string(), v.description("The branch's thumbnail URL.")),
                    ),
                    last_modified: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The UTC ISO 8601 time at which the branch was last modified.'),
                    ),
                  }),
                ),
                v.description(
                  "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
                ),
              ),
            ),
          }),
        ),
        v.description('An array of the files directly in the folder.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FoldersFolderIdMeta = os
  .route({
    method: 'GET',
    path: '/v2/folders/{folder_id}/meta',
    tags: ['Folders'],
    summary: 'Get folder metadata',
    description:
      'Get metadata for a folder (name, thumbnail, file count, timestamps) without enumerating its files.',
    successDescription: 'Response from the GET /v2/folders/{folder_id}/meta endpoint.',
  })
  .input(v.object({ folder_id: v.string() }))
  .output(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the folder.')),
      name: v.pipe(v.string(), v.description('The name of the folder.')),
      thumbnail_url: v.pipe(
        v.nullable(v.string()),
        v.description('A URL to a thumbnail image of the folder. Null if the folder has no files.'),
      ),
      file_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of files in the folder.'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The UTC ISO 8601 time at which the folder was last updated.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The UTC ISO 8601 time at which the folder was created.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Webhooks = os
  .route({
    method: 'GET',
    path: '/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'Get webhooks by context or plan',
    description:
      'Returns a list of webhooks corresponding to the context or plan provided, if they exist. For plan, the webhooks for all contexts that you have access to will be returned, and theresponse is paginated',
    successDescription: 'Response from the GET /v2/webhooks endpoint.',
  })
  .input(
    v.object({
      context: v.optional(v.string()),
      context_id: v.optional(v.string()),
      plan_api_id: v.optional(v.string()),
      cursor: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
      pagination: v.optional(ResponsePaginationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Webhooks = os
  .route({
    method: 'POST',
    path: '/v2/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    description:
      'Create a new webhook which will call the specified endpoint when the event triggers. By default, this webhook will automatically send a PING event to the endpoint when it is created. If this behavior is not desired, you can create the webhook and set the status to PAUSED and reactivate it later.',
    successDescription: 'Response from the POST /v2/webhooks endpoint.',
  })
  .input(
    v.object({
      event_type: WebhookV2EventSchema,
      team_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      context: v.pipe(
        v.string(),
        v.description('Context to create the webhook for. Must be "team", "project", or "file".'),
      ),
      context_id: v.pipe(
        v.string(),
        v.description('The id of the context you want to receive updates about.'),
      ),
      endpoint: v.pipe(
        v.string(),
        v.description(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
      ),
      passcode: v.pipe(
        v.string(),
        v.description(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
      ),
      status: v.optional(
        v.pipe(
          WebhookV2StatusSchema,
          v.description('State of the webhook, including any error state it may be in'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User provided description or name for the webhook. Max length 150 characters.',
          ),
        ),
      ),
    }),
  )
  .output(WebhookV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v2/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Get a webhook',
    description: 'Get a webhook by ID.',
    successDescription: 'Response from the GET /v2/webhooks/{webhook_id} endpoint.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(WebhookV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2WebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/v2/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    description: 'Update a webhook by ID.',
    successDescription: 'Response from the PUT /v2/webhooks/{webhook_id} endpoint.',
  })
  .input(
    v.object({
      webhook_id: v.string(),
      event_type: WebhookV2EventSchema,
      endpoint: v.pipe(
        v.string(),
        v.description(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
      ),
      passcode: v.pipe(
        v.string(),
        v.description(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
      ),
      status: v.optional(WebhookV2StatusSchema),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'User provided description or name for the webhook. Max length 150 characters.',
          ),
        ),
      ),
    }),
  )
  .output(WebhookV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2WebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v2/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
    description: 'Deletes the specified webhook. This operation cannot be reversed.',
    successDescription: 'Response from the DELETE /v2/webhooks/{webhook_id} endpoint.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(WebhookV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TeamsTeamIdWebhooks = os
  .route({
    method: 'GET',
    path: '/v2/teams/{team_id}/webhooks',
    tags: ['Webhooks'],
    summary: '[Deprecated] Get team webhooks',
    description: 'Returns all webhooks registered under the specified team.',
    deprecated: true,
    successDescription: 'Response from the GET /v2/teams/{team_id}/webhooks endpoint.',
  })
  .input(v.object({ team_id: v.string() }))
  .output(
    v.object({
      webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WebhooksWebhookIdRequests = os
  .route({
    method: 'GET',
    path: '/v2/webhooks/{webhook_id}/requests',
    tags: ['Webhooks'],
    summary: 'Get webhook requests',
    description: 'Returns all webhook requests sent within the last week. Useful for debugging.',
    successDescription: 'Response from the GET /v2/webhooks/{webhook_id}/requests endpoint.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(
    v.object({
      requests: v.pipe(
        v.array(WebhookV2RequestSchema),
        v.description('An array of webhook requests.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
