import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sentryAppInstallationsRouter = t.router({
  postSentryAppInstallationsUuidExternalIssueActions: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        expectedExternalIssueUrl: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1))),
        groupId: v.pipe(v.string(), v.description('The numeric Sentry issue ID.')),
        action: v.pipe(
          v.picklist(['link', 'create']),
          v.description('The action to perform: `link` or `create`.'),
        ),
        uri: v.pipe(
          v.string(),
          v.description("The relative callback URI from the app's issue-link form."),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the external issue link')),
        issueId: v.pipe(v.string(), v.description('ID of the Sentry issue')),
        serviceType: v.pipe(
          v.string(),
          v.description('Slug of the custom integration that created the external issue'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Display name of the external issue, such as ABC-123'),
        ),
        webUrl: v.pipe(v.string(), v.description('URL of the external issue')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentryAppInstallationsUuidExternalRequests: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        uri: v.pipe(v.string(), v.minCodePoints(1)),
        projectId: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        dependentData: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.object({
        choices: v.pipe(
          v.array(v.array(v.string())),
          v.description(
            'Select options returned by the installed app. Each choice is a `[value, label]` pair',
          ),
        ),
        defaultValue: v.optional(
          v.pipe(
            v.string(),
            v.description('Value of the option to select by default, if the app returned one'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSentryAppInstallationsUuidExternalIssues: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        issueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the Sentry issue to link the external issue to.'),
        ),
        webUrl: v.pipe(
          v.string(),
          v.description('The URL of the external service to link the issue to.'),
        ),
        project: v.pipe(v.string(), v.description("The external service's project.")),
        identifier: v.pipe(v.string(), v.description('A unique identifier of the external issue.')),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the external issue link')),
        issueId: v.pipe(v.string(), v.description('ID of the Sentry issue')),
        serviceType: v.pipe(
          v.string(),
          v.description('Slug of the custom integration that created the external issue'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Display name of the external issue, such as ABC-123'),
        ),
        webUrl: v.pipe(v.string(), v.description('URL of the external issue')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentryAppInstallationsUuidExternalIssuesExternalIssueId: t.procedure
    .input(v.object({ uuid: v.string(), external_issue_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
