import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSentryAppInstallationsUuidExternalIssueActions = os
  .route({
    method: 'POST',
    path: '/sentry-app-installations/{uuid}/external-issue-actions/',
    tags: ['Integration'],
    summary: 'Create or Link an External Issue Through a Sentry App',
    description:
      "**Experimental:** This API is under active development and may change.\n\nInvoke the installed app's issue-link callback and store the returned association.\nSubmit the app-specific form fields alongside `groupId`, `action`, and `uri`.\nThe installation UUID, form fields, and `uri` come from the organization's\n`issue-link` Sentry App components.\n\nFor `action=link`, the optional `expectedExternalIssueUrl` query parameter\nrequires an exact canonical `webUrl` match. An existing matching link is\nreturned with HTTP 200 without calling the App; a different link\nreturns 409. The callback must also return this URL before a new link is\nsaved. Callback effects cannot be rolled back if its response conflicts.\nA new association returns HTTP 201. Omitting the parameter preserves the\nApp's existing replacement behavior and HTTP 200 response.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentryAppInstallationsUuidExternalRequests = os
  .route({
    method: 'GET',
    path: '/sentry-app-installations/{uuid}/external-requests/',
    tags: ['Integration'],
    summary: "Retrieve a Sentry App's Select Field Options",
    description:
      '**Experimental:** This API is under active development and may change.\n\nRequest select options from the installed app. Each choice contains its value followed by its label.',
  })
  .input(
    v.object({
      uuid: v.string(),
      uri: v.pipe(v.string(), v.minCodePoints(1)),
      projectId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSentryAppInstallationsUuidExternalIssues = os
  .route({
    method: 'POST',
    path: '/sentry-app-installations/{uuid}/external-issues/',
    tags: ['Integration'],
    description: 'Create or update an external issue from an integration platform integration.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSentryAppInstallationsUuidExternalIssuesExternalIssueId = os
  .route({
    method: 'DELETE',
    path: '/sentry-app-installations/{uuid}/external-issues/{external_issue_id}/',
    tags: ['Integration'],
    description: 'Delete an external issue.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ uuid: v.string(), external_issue_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
