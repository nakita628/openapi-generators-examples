import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FolderSchema,
  ResponsePaginationSchema,
  WebhookV2EventSchema,
  WebhookV2RequestSchema,
  WebhookV2Schema,
  WebhookV2StatusSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2TeamsTeamIdFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFiles: t.procedure
    .input(v.object({ folder_id: v.string(), branch_data: v.optional(v.boolean(), false) }))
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
                        v.description(
                          'The UTC ISO 8601 time at which the branch was last modified.',
                        ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdMeta: t.procedure
    .input(v.object({ folder_id: v.string() }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The ID of the folder.')),
        name: v.pipe(v.string(), v.description('The name of the folder.')),
        thumbnail_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A URL to a thumbnail image of the folder. Null if the folder has no files.',
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      v.partial(
        v.object({
          context: v.string(),
          context_id: v.string(),
          plan_api_id: v.string(),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.object({
        webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
        pagination: v.optional(ResponsePaginationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: v.string() }))
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WebhooksWebhookId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
        v.check((input) => ['team_id'].every((key) => Object.hasOwn(input, key))),
      ),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(v.object({ webhook_id: v.string() }))
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdWebhooks: t.procedure
    .input(v.object({ team_id: v.string() }))
    .output(
      v.object({
        webhooks: v.pipe(v.array(WebhookV2Schema), v.description('An array of webhooks.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookIdRequests: t.procedure
    .input(v.object({ webhook_id: v.string() }))
    .output(
      v.object({
        requests: v.pipe(
          v.array(WebhookV2RequestSchema),
          v.description('An array of webhook requests.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
