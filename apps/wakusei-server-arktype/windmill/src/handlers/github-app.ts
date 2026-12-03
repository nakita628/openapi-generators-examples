import { os } from '@orpc/server'
import { type } from 'arktype'
import { GithubInstallationsSchema } from '../components'

export const getGithubAppConnectedRepositories = os
  .route({
    method: 'GET',
    path: '/github_app/connected_repositories',
    tags: ['Git Sync'],
    summary: 'get connected repositories',
    successDescription: 'connected repositories',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GithubInstallationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubAppGhesConfig = os
  .route({
    method: 'GET',
    path: '/github_app/ghes_config',
    tags: ['Git Sync'],
    summary: 'Get GHES app config',
    description:
      'Returns the GitHub Enterprise Server app configuration (without private key) for constructing the installation URL',
    successDescription: 'GHES app configuration',
  })
  .output(
    type({
      base_url: 'string',
      app_slug: 'string',
      client_id: 'string',
      'app_owner?': 'string | null',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGithubAppGhesDiscover = os
  .route({
    method: 'GET',
    path: '/github_app/ghes/discover',
    tags: ['Git Sync'],
    summary: 'Discover GHES App installations',
    description:
      'Lists every installation the configured self-managed GitHub App can see,\nannotated with the workspaces in this Windmill instance the\ninstallation is currently assigned to. Super-admin only.\n',
    successDescription: 'Discovered installations',
  })
  .output(
    type(
      type({
        installation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        account_id: type('string').describe(
          "GitHub login of the installation's account (org or user)",
        ),
        assigned_workspaces: type(
          type({ workspace_id: 'string', provisioned_by_admin: 'boolean' }),
        ).array(),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGithubAppGhesAssign = os
  .route({
    method: 'POST',
    path: '/github_app/ghes/assign',
    tags: ['Git Sync'],
    summary: 'Assign GHES installation to a workspace',
    description:
      'Assigns a discovered GHES App installation to a workspace. The resulting\ninstallation is marked as admin-provisioned, so workspace admins cannot\nremove it. Super-admin only.\n',
    successDescription: 'Installation assigned',
  })
  .input(
    type({
      workspace_id: 'string',
      installation_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGithubAppGhesAssignWorkspaceIdInstallationId = os
  .route({
    method: 'DELETE',
    path: '/github_app/ghes/assign/{workspace_id}/{installation_id}',
    tags: ['Git Sync'],
    summary: 'Unassign GHES installation from a workspace',
    description:
      'Removes an installation (admin-provisioned or otherwise) from a\nworkspace. Super-admin only. Does not affect the installation on the\nGitHub side.\n',
    successDescription: 'Installation unassigned',
  })
  .input(
    type({
      workspace_id: type('string'),
      installation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
