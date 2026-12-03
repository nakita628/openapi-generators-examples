import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      uuid: z.string(),
      uri: z.string().min(1),
      projectId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
        .meta({ description: 'Value of the option to select by default, if the app returned one' })
        .exactOptional(),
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
  .input(z.object({ uuid: z.string(), external_issue_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
