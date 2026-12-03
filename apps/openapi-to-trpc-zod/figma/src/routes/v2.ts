import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdFiles: t.procedure
    .input(
      z.object({ folder_id: z.string(), branch_data: z.boolean().default(false).exactOptional() }),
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
                .meta({
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FoldersFolderIdMeta: t.procedure
    .input(z.object({ folder_id: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The ID of the folder.' }),
        name: z.string().meta({ description: 'The name of the folder.' }),
        thumbnail_url: z
          .string()
          .nullable()
          .meta({
            description:
              'A URL to a thumbnail image of the folder. Null if the folder has no files.',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Webhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2WebhooksWebhookId: t.procedure
    .input(
      z
        .looseObject({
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
        })
        .refine((val) => ['team_id'].every((key) => Object.hasOwn(val, key))),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamsTeamIdWebhooks: t.procedure
    .input(z.object({ team_id: z.string() }))
    .output(
      z.object({
        webhooks: z.array(WebhookV2Schema).meta({ description: 'An array of webhooks.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WebhooksWebhookIdRequests: t.procedure
    .input(z.object({ webhook_id: z.string() }))
    .output(
      z.object({
        requests: z
          .array(WebhookV2RequestSchema)
          .meta({ description: 'An array of webhook requests.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
