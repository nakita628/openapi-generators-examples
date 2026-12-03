import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GithubInstallationsSchema } from '../components'

const t = initTRPC.create()

export const githubAppRouter = t.router({
  getGithubAppConnectedRepositories: t.procedure
    .input(z.object({ page: z.int().default(1).exactOptional() }))
    .output(GithubInstallationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesConfig: t.procedure
    .output(
      z.object({
        base_url: z.string(),
        app_slug: z.string(),
        client_id: z.string(),
        app_owner: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesDiscover: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubAppGhesAssign: t.procedure
    .input(
      z.object({
        workspace_id: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubAppGhesAssignWorkspaceIdInstallationId: t.procedure
    .input(
      z.object({
        workspace_id: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
