import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const organizationRouter = t.router({
  postOrganization: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrId: t.procedure
    .input(z.object({ 'org-slug-or-id': z.string() }))
    .output(
      z
        .object({ message: z.string().meta({ description: 'A human-readable message' }) })
        .meta({ description: 'message response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdProject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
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
                examples: [
                  'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                ],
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
