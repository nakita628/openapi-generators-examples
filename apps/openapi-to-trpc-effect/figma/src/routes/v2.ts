import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The team's name." }),
          folders: Schema.Array(FolderSchema).annotate({
            description:
              "An array of the team's top-level folders. Each folder's `parent_folder_id` is null.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFolders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The parent folder's name." }),
          folders: Schema.Array(FolderSchema).annotate({
            description:
              "An array of the folder's direct subfolders. Each subfolder's `parent_folder_id` equals the requested folder's ID.",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          branch_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The folder's name." }),
          files: Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: "The file's key." }),
              name: Schema.String.annotate({ description: "The file's name." }),
              thumbnail_url: Schema.optionalKey(
                Schema.String.annotate({ description: "The file's thumbnail URL." }),
              ),
              last_modified: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The UTC ISO 8601 time at which the file was last modified.',
              }),
              branches: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String.annotate({ description: "The branch's file key." }),
                    name: Schema.String.annotate({ description: "The branch's name." }),
                    thumbnail_url: Schema.optionalKey(
                      Schema.String.annotate({ description: "The branch's thumbnail URL." }),
                    ),
                    last_modified: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'The UTC ISO 8601 time at which the branch was last modified.',
                    }),
                  }),
                ).annotate({
                  description:
                    "Present only when `branch_data` is true and the file has branches. An array of the file's branches.",
                }),
              ),
            }),
          ).annotate({ description: 'An array of the files directly in the folder.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the folder.' }),
          name: Schema.String.annotate({ description: 'The name of the folder.' }),
          thumbnail_url: Schema.NullOr(Schema.String).annotate({
            description:
              'A URL to a thumbnail image of the folder. Null if the folder has no files.',
          }),
          file_count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of files in the folder.',
          }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The UTC ISO 8601 time at which the folder was last updated.',
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the folder was created.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          context_id: Schema.optionalKey(Schema.String),
          plan_api_id: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhooks: Schema.Array(WebhookV2Schema).annotate({
            description: 'An array of webhooks.',
          }),
          pagination: Schema.optionalKey(ResponsePaginationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type: WebhookV2EventSchema,
          team_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
              jsonSchemaDeprecated: true,
            }),
          ),
          context: Schema.String.annotate({
            description: 'Context to create the webhook for. Must be "team", "project", or "file".',
          }),
          context_id: Schema.String.annotate({
            description: 'The id of the context you want to receive updates about.',
          }),
          endpoint: Schema.String.annotate({
            description:
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          }),
          passcode: Schema.String.annotate({
            description:
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          }),
          status: Schema.optionalKey(
            WebhookV2StatusSchema.annotate({
              description: 'State of the webhook, including any error state it may be in',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User provided description or name for the webhook. Max length 150 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            webhook_id: Schema.String,
            event_type: WebhookV2EventSchema,
            endpoint: Schema.String.annotate({
              description:
                'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
            }),
            passcode: Schema.String.annotate({
              description:
                'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
            }),
            status: Schema.optionalKey(
              WebhookV2StatusSchema.annotate({
                description: 'State of the webhook, including any error state it may be in',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'User provided description or name for the webhook. Max length 150 characters.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['team_id'].every((key) => Object.hasOwn(input, key))),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhooks: Schema.Array(WebhookV2Schema).annotate({
            description: 'An array of webhooks.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookIdRequests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requests: Schema.Array(WebhookV2RequestSchema).annotate({
            description: 'An array of webhook requests.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
