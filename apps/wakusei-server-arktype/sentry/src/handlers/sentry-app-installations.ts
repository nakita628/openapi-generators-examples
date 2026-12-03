import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      uuid: type('string'),
      'expectedExternalIssueUrl?': type('string.url').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      groupId: type('string').describe('The numeric Sentry issue ID.'),
      action: type("'link' | 'create'").describe('The action to perform: `link` or `create`.'),
      uri: type('string').describe("The relative callback URI from the app's issue-link form."),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the external issue link'),
      issueId: type('string').describe('ID of the Sentry issue'),
      serviceType: type('string').describe(
        'Slug of the custom integration that created the external issue',
      ),
      displayName: type('string').describe('Display name of the external issue, such as ABC-123'),
      webUrl: type('string').describe('URL of the external issue'),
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
    type({
      uuid: type('string'),
      uri: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'projectId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'dependentData?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type({
      choices: type('string[][]').describe(
        'Select options returned by the installed app. Each choice is a `[value, label]` pair',
      ),
      'defaultValue?': type('string').describe(
        'Value of the option to select by default, if the app returned one',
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
    type({
      uuid: type('string'),
      issueId: type('number.integer').describe(
        'The ID of the Sentry issue to link the external issue to.',
      ),
      webUrl: type('string').describe('The URL of the external service to link the issue to.'),
      project: type('string').describe("The external service's project."),
      identifier: type('string').describe('A unique identifier of the external issue.'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the external issue link'),
      issueId: type('string').describe('ID of the Sentry issue'),
      serviceType: type('string').describe(
        'Slug of the custom integration that created the external issue',
      ),
      displayName: type('string').describe('Display name of the external issue, such as ABC-123'),
      webUrl: type('string').describe('URL of the external issue'),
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
  .input(type({ uuid: type('string'), external_issue_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
