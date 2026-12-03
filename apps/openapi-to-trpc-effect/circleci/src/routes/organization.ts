import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const organizationRouter = t.router({
  postOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the organization.' }),
          vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
            description: 'The version control system type for the organization.',
            jsonSchemaExamples: ['github'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique ID of the organization.' }),
          name: Schema.String.annotate({ description: 'The name of the organization.' }),
          slug: Schema.String.annotate({
            description:
              'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          }),
          vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
            description: 'The version control system type for the organization.',
            jsonSchemaExamples: ['github'],
          }),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL for the avatar for the organization.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique ID of the organization.' }),
          name: Schema.String.annotate({ description: 'The name of the organization.' }),
          slug: Schema.String.annotate({
            description:
              'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
          }),
          vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
            description: 'The version control system type for the organization.',
            jsonSchemaExamples: ['github'],
          }),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL for the avatar for the organization.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-slug-or-id': Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the project',
            jsonSchemaExamples: ['api-preview-docs'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({
            description:
              'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the project',
            jsonSchemaExamples: ['api-preview-docs'],
          }),
          id: Schema.String.check(Schema.isUUID()),
          organization_name: Schema.String.annotate({
            description: 'The name of the organization the project belongs to',
            jsonSchemaExamples: ['CircleCI-Public'],
          }),
          organization_slug: Schema.String.annotate({
            description: 'The slug of the organization the project belongs to',
            jsonSchemaExamples: ['gh/CircleCI-Public'],
          }),
          organization_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The id of the organization the project belongs to',
            jsonSchemaExamples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
          }),
          vcs_info: Schema.Struct({
            vcs_url: Schema.String.annotate({
              description: "URL to the repository hosting the project's code",
              jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
            provider: Schema.Literals(['Bitbucket', 'CircleCI', 'GitHub']).annotate({
              description: 'The VCS provider',
            }),
            default_branch: Schema.String.annotate({ jsonSchemaExamples: ['main'] }),
          }).annotate({
            description: 'Information about the VCS that hosts the project source code.',
          }),
        }).annotate({ description: 'NOTE: The definition of Project is subject to change.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'URL orb allow-list entry UUID.',
                jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
              }),
              name: Schema.String.annotate({
                description: 'Name of the URL orb allow-list entry.',
                jsonSchemaExamples: [
                  'Allow URL orbs from raw.githubusercontent.com/CircleCI-Public',
                ],
              }),
              prefix: Schema.Unknown.annotate({
                description:
                  'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
                jsonSchemaExamples: [
                  'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
                ],
              }),
              auth: Schema.Literals([
                'github-oauth',
                'none',
                'bitbucket-oauth',
                'github-app',
              ]).annotate({
                description:
                  'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
                jsonSchemaExamples: ['github-app'],
              }),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrgSlugOrIdUrlOrbAllowList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-slug-or-id': Schema.String,
          name: Schema.String.annotate({
            description: 'Name of the URL orb allow-list entry.',
            jsonSchemaExamples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
          prefix: Schema.Unknown.annotate({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            jsonSchemaExamples: [
              'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
            ],
          }),
          auth: Schema.Literals(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']).annotate(
            {
              description:
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              jsonSchemaExamples: ['github-app'],
            },
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'URL orb allow-list entry UUID.',
            jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
          message: Schema.String.annotate({
            description: 'Message describing the outcome of an operation',
            jsonSchemaExamples: ['Created.'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'org-slug-or-id': Schema.String, 'allow-list-entry-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'URL orb allow-list entry UUID.',
            jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
          message: Schema.String.annotate({
            description: 'Message describing the outcome of an operation',
            jsonSchemaExamples: ['Created.'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
