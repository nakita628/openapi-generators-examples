import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
    v.object({
      base_url: v.string(),
      app_slug: v.string(),
      client_id: v.string(),
      app_owner: v.optional(v.nullable(v.string())),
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
    v.array(
      v.object({
        installation_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        account_id: v.pipe(
          v.string(),
          v.description("GitHub login of the installation's account (org or user)"),
        ),
        assigned_workspaces: v.array(
          v.object({ workspace_id: v.string(), provisioned_by_admin: v.boolean() }),
        ),
      }),
    ),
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
    v.object({
      workspace_id: v.string(),
      installation_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
    v.object({
      workspace_id: v.string(),
      installation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
