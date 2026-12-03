import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      name: z.string().meta({ description: 'The name of the organization.' }),
      vcs_type: z
        .enum(['github', 'bitbucket', 'circleci'])
        .meta({
          description: 'The version control system type for the organization.',
          examples: ['github'],
        }),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'The unique ID of the organization.' }),
      name: z.string().meta({ description: 'The name of the organization.' }),
      slug: z
        .string()
        .meta({
          description:
            'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        }),
      vcs_type: z
        .enum(['github', 'bitbucket', 'circleci'])
        .meta({
          description: 'The version control system type for the organization.',
          examples: ['github'],
        }),
      avatar_url: z
        .string()
        .meta({ description: 'The URL for the avatar for the organization.' })
        .exactOptional(),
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
  .input(z.object({ 'org-slug-or-id': z.string() }))
  .output(
    z.object({
      id: z.string().meta({ description: 'The unique ID of the organization.' }),
      name: z.string().meta({ description: 'The name of the organization.' }),
      slug: z
        .string()
        .meta({
          description:
            'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
        }),
      vcs_type: z
        .enum(['github', 'bitbucket', 'circleci'])
        .meta({
          description: 'The version control system type for the organization.',
          examples: ['github'],
        }),
      avatar_url: z
        .string()
        .meta({ description: 'The URL for the avatar for the organization.' })
        .exactOptional(),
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
  .input(z.object({ 'org-slug-or-id': z.string() }))
  .output(
    z
      .object({ message: z.string().meta({ description: 'A human-readable message' }) })
      .meta({ description: 'message response' }),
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
    z.object({
      'org-slug-or-id': z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
    }),
  )
  .output(
    z
      .object({
        slug: z
          .string()
          .meta({
            description:
              'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
            examples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
        id: z.uuid(),
        organization_name: z
          .string()
          .meta({
            description: 'The name of the organization the project belongs to',
            examples: ['CircleCI-Public'],
          }),
        organization_slug: z
          .string()
          .meta({
            description: 'The slug of the organization the project belongs to',
            examples: ['gh/CircleCI-Public'],
          }),
        organization_id: z
          .uuid()
          .meta({
            description: 'The id of the organization the project belongs to',
            examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
          }),
        vcs_info: z
          .object({
            vcs_url: z
              .string()
              .meta({
                description: "URL to the repository hosting the project's code",
                examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
            provider: z
              .enum(['Bitbucket', 'CircleCI', 'GitHub'])
              .meta({ description: 'The VCS provider' }),
            default_branch: z.string().meta({ examples: ['main'] }),
          })
          .meta({ description: 'Information about the VCS that hosts the project source code.' }),
      })
      .meta({ description: 'NOTE: The definition of Project is subject to change.' }),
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
  .input(z.object({ 'org-slug-or-id': z.string() }))
  .output(
    z.object({
      items: z.array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'URL orb allow-list entry UUID.',
              examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
            }),
          name: z
            .string()
            .meta({
              description: 'Name of the URL orb allow-list entry.',
              examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
            }),
          prefix: z
            .any()
            .meta({
              description:
                'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
              examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
            }),
          auth: z
            .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
            .meta({
              description:
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              examples: ['github-app'],
            }),
        }),
      ),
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
    z.object({
      'org-slug-or-id': z.string(),
      name: z
        .string()
        .meta({
          description: 'Name of the URL orb allow-list entry.',
          examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
        }),
      prefix: z
        .any()
        .meta({
          description:
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
        }),
      auth: z
        .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
        .meta({
          description:
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          examples: ['github-app'],
        }),
    }),
  )
  .output(
    z.object({
      id: z
        .string()
        .meta({
          description: 'URL orb allow-list entry UUID.',
          examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
        }),
      message: z
        .string()
        .meta({
          description: 'Message describing the outcome of an operation',
          examples: ['Created.'],
        }),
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
  .input(z.object({ 'org-slug-or-id': z.string(), 'allow-list-entry-id': z.string() }))
  .output(
    z.object({
      id: z
        .string()
        .meta({
          description: 'URL orb allow-list entry UUID.',
          examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
        }),
      message: z
        .string()
        .meta({
          description: 'Message describing the outcome of an operation',
          examples: ['Created.'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
