import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sentryAppInstallationsRouter = t.router({
  postSentryAppInstallationsUuidExternalIssueActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          expectedExternalIssueUrl: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          groupId: Schema.String.annotate({ description: 'The numeric Sentry issue ID.' }),
          action: Schema.Literals(['link', 'create']).annotate({
            description: 'The action to perform: `link` or `create`.',
          }),
          uri: Schema.String.annotate({
            description: "The relative callback URI from the app's issue-link form.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the external issue link' }),
          issueId: Schema.String.annotate({ description: 'ID of the Sentry issue' }),
          serviceType: Schema.String.annotate({
            description: 'Slug of the custom integration that created the external issue',
          }),
          displayName: Schema.String.annotate({
            description: 'Display name of the external issue, such as ABC-123',
          }),
          webUrl: Schema.String.annotate({ description: 'URL of the external issue' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentryAppInstallationsUuidExternalRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          uri: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          projectId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          dependentData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          choices: Schema.Array(Schema.Array(Schema.String)).annotate({
            description:
              'Select options returned by the installed app. Each choice is a `[value, label]` pair',
          }),
          defaultValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Value of the option to select by default, if the app returned one',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSentryAppInstallationsUuidExternalIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String,
          issueId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the Sentry issue to link the external issue to.',
          }),
          webUrl: Schema.String.annotate({
            description: 'The URL of the external service to link the issue to.',
          }),
          project: Schema.String.annotate({ description: "The external service's project." }),
          identifier: Schema.String.annotate({
            description: 'A unique identifier of the external issue.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the external issue link' }),
          issueId: Schema.String.annotate({ description: 'ID of the Sentry issue' }),
          serviceType: Schema.String.annotate({
            description: 'Slug of the custom integration that created the external issue',
          }),
          displayName: Schema.String.annotate({
            description: 'Display name of the external issue, such as ABC-123',
          }),
          webUrl: Schema.String.annotate({ description: 'URL of the external issue' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentryAppInstallationsUuidExternalIssuesExternalIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.String, external_issue_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
