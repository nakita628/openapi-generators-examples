import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ team_id: z.string() }))
  .output(
    z.object({
      name: z.string().meta({ description: "The team's name." }),
      folders: z
        .array(FolderSchema)
        .meta({
          description:
            "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
        }),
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
  .input(z.object({ folder_id: z.string() }))
  .output(
    z.object({
      name: z.string().meta({ description: "The parent folder's name." }),
      folders: z
        .array(FolderSchema)
        .meta({
          description:
            "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
        }),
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
    z.object({ folder_id: z.string(), branch_data: z.stringbool().default(false).exactOptional() }),
  )
  .output(
    z.object({
      name: z.string().meta({ description: "The folder's name." }),
      files: z
        .array(
          z.object({
            key: z.string().meta({ description: "The file's key." }),
            name: z.string().meta({ description: "The file's name." }),
            thumbnail_url: z
              .string()
              .meta({ description: "The file's thumbnail URL." })
              .exactOptional(),
            last_modified: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
            branches: z
              .array(
                z.object({
                  key: z.string().meta({ description: "The branch's file key." }),
                  name: z.string().meta({ description: "The branch's name." }),
                  thumbnail_url: z
                    .string()
                    .meta({ description: "The branch's thumbnail URL." })
                    .exactOptional(),
                  last_modified: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'The UTC ISO 8601 time at which the branch was last modified.',
                    }),
                }),
              )
              .meta({
                description:
                  "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of the files directly in the folder.' }),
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
  .input(z.object({ folder_id: z.string() }))
  .output(
    z.object({
      id: z.string().meta({ description: 'The ID of the folder.' }),
      name: z.string().meta({ description: 'The name of the folder.' }),
      thumbnail_url: z
        .string()
        .nullable()
        .meta({
          description: 'A URL to a thumbnail image of the folder. Null if the folder has no files.',
        }),
      file_count: z.int().meta({ description: 'The number of files in the folder.' }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC ISO 8601 time at which the folder was last updated.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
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
    z.object({
      context: z.string().exactOptional(),
      context_id: z.string().exactOptional(),
      plan_api_id: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
      pagination: ResponsePaginationSchema.exactOptional(),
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
    z.object({
      event_type: WebhookV2EventSchema,
      team_id: z
        .string()
        .meta({
          description:
            "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
          deprecated: true,
        })
        .exactOptional(),
      context: z
        .string()
        .meta({
          description: 'Context to create the webhook for. Must be "team", "project", or "file".',
        }),
      context_id: z
        .string()
        .meta({ description: 'The id of the context you want to receive updates about.' }),
      endpoint: z
        .string()
        .meta({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
      passcode: z
        .string()
        .meta({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
      status: WebhookV2StatusSchema.meta({
        description: 'State of the webhook, including any error state it may be in',
      }).exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'User provided description or name for the webhook. Max length 150 characters.',
        })
        .exactOptional(),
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
  .input(z.object({ webhook_id: z.string() }))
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
    z.object({
      webhook_id: z.string(),
      event_type: WebhookV2EventSchema,
      endpoint: z
        .string()
        .meta({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
      passcode: z
        .string()
        .meta({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
      status: WebhookV2StatusSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'User provided description or name for the webhook. Max length 150 characters.',
        })
        .exactOptional(),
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
  .input(z.object({ webhook_id: z.string() }))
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
  .input(z.object({ team_id: z.string() }))
  .output(
    z.object({ webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }) }),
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
  .input(z.object({ webhook_id: z.string() }))
  .output(
    z.object({
      requests: z
        .array(WebhookV2RequestSchema)
        .meta({ description: 'An array of webhook requests.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
