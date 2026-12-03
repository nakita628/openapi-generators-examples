import { os } from '@orpc/server'
import { type } from 'arktype'

export const postOrganization = os
  .route({
    method: 'POST',
    path: '/organization',
    tags: ['Organization'],
    summary: 'Create a new organization',
    description:
      'Create a new organization. For VCS providers (GitHub/Bitbucket), this validates access and syncs org data. For standalone orgs, this creates a new CircleCI organization.',
    successStatus: 201,
    successDescription: 'The newly created organization',
  })
  .input(
    type({
      name: type('string').describe('The name of the organization.'),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('The unique ID of the organization.'),
      name: type('string').describe('The name of the organization.'),
      slug: type('string').describe(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
      'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrgSlugOrId = os
  .route({
    method: 'GET',
    path: '/organization/{org-slug-or-id}',
    tags: ['Organization'],
    summary: 'Get an organization',
    description: 'Retrieve an organization by slug or ID',
    successDescription: 'An organization object',
  })
  .input(type({ 'org-slug-or-id': type('string') }))
  .output(
    type({
      id: type('string').describe('The unique ID of the organization.'),
      name: type('string').describe('The name of the organization.'),
      slug: type('string').describe(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
      'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrgSlugOrId = os
  .route({
    method: 'DELETE',
    path: '/organization/{org-slug-or-id}',
    tags: ['Organization'],
    summary: 'Delete an organization',
    description:
      'Delete an organization. This action will delete all projects including all build data for the organization.',
    successStatus: 202,
    successDescription: 'A confirmation message.',
  })
  .input(type({ 'org-slug-or-id': type('string') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrgSlugOrIdProject = os
  .route({
    method: 'POST',
    path: '/organization/{org-slug-or-id}/project',
    tags: ['Project'],
    summary: 'Create a new project',
    description: 'Create a new project. Works for all organization types.',
    successDescription: 'The new project',
  })
  .input(
    type({
      'org-slug-or-id': type('string'),
      name: type('string').describe('The name of the project'),
    }),
  )
  .output(
    type({
      slug: type('string').describe(
        'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
      ),
      name: type('string').describe('The name of the project'),
      id: 'string.uuid',
      organization_name: type('string').describe(
        'The name of the organization the project belongs to',
      ),
      organization_slug: type('string').describe(
        'The slug of the organization the project belongs to',
      ),
      organization_id: type('string.uuid').describe(
        'The id of the organization the project belongs to',
      ),
      vcs_info: type({
        vcs_url: type('string').describe("URL to the repository hosting the project's code"),
        provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
        default_branch: 'string',
      }).describe('Information about the VCS that hosts the project source code.'),
    }).describe('NOTE: The definition of Project is subject to change.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationOrgSlugOrIdUrlOrbAllowList = os
  .route({
    method: 'GET',
    path: '/organization/{org-slug-or-id}/url-orb-allow-list',
    tags: ['Organization'],
    summary: "List the entries in the org's URL Orb allow-list",
    description: "List the entries in the org's URL Orb allow-list",
    successDescription: 'URL Orb allow-list entries',
  })
  .input(type({ 'org-slug-or-id': type('string') }))
  .output(
    type({
      items: type(
        type({
          id: type('string').describe('URL orb allow-list entry UUID.'),
          name: type('string').describe('Name of the URL orb allow-list entry.'),
          prefix: type('unknown').describe(
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          ),
          auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationOrgSlugOrIdUrlOrbAllowList = os
  .route({
    method: 'POST',
    path: '/organization/{org-slug-or-id}/url-orb-allow-list',
    tags: ['Organization'],
    summary: 'Create a new URL Orb allow-list entry',
    description: 'Create a new URL Orb allow-list entry',
    successDescription: 'The ID of the new URL Orb allow-list entry',
  })
  .input(
    type({
      'org-slug-or-id': type('string'),
      name: type('string').describe('Name of the URL orb allow-list entry.'),
      prefix: type('unknown').describe(
        'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
      ),
      auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
        'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('URL orb allow-list entry UUID.'),
      message: type('string').describe('Message describing the outcome of an operation'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId = os
  .route({
    method: 'DELETE',
    path: '/organization/{org-slug-or-id}/url-orb-allow-list/{allow-list-entry-id}',
    tags: ['Organization'],
    summary: "Remove an entry from the org's URL orb allow-list",
    description: "Remove an entry from the org's URL orb allow-list",
    successDescription: 'The ID of the removed URL Orb allow-list entry',
  })
  .input(type({ 'org-slug-or-id': type('string'), 'allow-list-entry-id': type('string') }))
  .output(
    type({
      id: type('string').describe('URL orb allow-list entry UUID.'),
      message: type('string').describe('Message describing the outcome of an operation'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
