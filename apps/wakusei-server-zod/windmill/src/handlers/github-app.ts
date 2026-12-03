import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      base_url: z.string(),
      app_slug: z.string(),
      client_id: z.string(),
      app_owner: z.string().nullable().exactOptional(),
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
    z.array(
      z.object({
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        account_id: z
          .string()
          .meta({ description: "GitHub login of the installation's account (org or user)" }),
        assigned_workspaces: z.array(
          z.object({ workspace_id: z.string(), provisioned_by_admin: z.boolean() }),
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
    z.object({
      workspace_id: z.string(),
      installation_id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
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
  .input(z.object({ workspace_id: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
