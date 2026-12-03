import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sentryAppInstallationsRouter = t.router({
  postSentryAppInstallationsUuidExternalIssueActions: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        expectedExternalIssueUrl: z.url().min(1).exactOptional(),
        groupId: z.string().meta({ description: 'The numeric Sentry issue ID.' }),
        action: z
          .enum(['link', 'create'])
          .meta({ description: 'The action to perform: `link` or `create`.' }),
        uri: z
          .string()
          .meta({ description: "The relative callback URI from the app's issue-link form." }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the external issue link' }),
        issueId: z.string().meta({ description: 'ID of the Sentry issue' }),
        serviceType: z
          .string()
          .meta({ description: 'Slug of the custom integration that created the external issue' }),
        displayName: z
          .string()
          .meta({ description: 'Display name of the external issue, such as ABC-123' }),
        webUrl: z.string().meta({ description: 'URL of the external issue' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentryAppInstallationsUuidExternalRequests: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        uri: z.string().min(1),
        projectId: z.int().exactOptional(),
        query: z.string().min(1).exactOptional(),
        dependentData: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        choices: z
          .array(z.array(z.string()))
          .meta({
            description:
              'Select options returned by the installed app. Each choice is a `[value, label]` pair',
          }),
        defaultValue: z
          .string()
          .meta({
            description: 'Value of the option to select by default, if the app returned one',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSentryAppInstallationsUuidExternalIssues: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        issueId: z
          .int()
          .meta({ description: 'The ID of the Sentry issue to link the external issue to.' }),
        webUrl: z
          .string()
          .meta({ description: 'The URL of the external service to link the issue to.' }),
        project: z.string().meta({ description: "The external service's project." }),
        identifier: z.string().meta({ description: 'A unique identifier of the external issue.' }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the external issue link' }),
        issueId: z.string().meta({ description: 'ID of the Sentry issue' }),
        serviceType: z
          .string()
          .meta({ description: 'Slug of the custom integration that created the external issue' }),
        displayName: z
          .string()
          .meta({ description: 'Display name of the external issue, such as ABC-123' }),
        webUrl: z.string().meta({ description: 'URL of the external issue' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentryAppInstallationsUuidExternalIssuesExternalIssueId: t.procedure
    .input(z.object({ uuid: z.string(), external_issue_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
