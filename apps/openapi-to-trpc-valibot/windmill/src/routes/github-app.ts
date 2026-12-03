import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GithubInstallationsSchema } from '../components'

const t = initTRPC.create()

export const githubAppRouter = t.router({
  getGithubAppConnectedRepositories: t.procedure
    .input(v.object({ page: v.optional(v.pipe(v.number(), v.integer()), 1) }))
    .output(GithubInstallationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesConfig: t.procedure
    .output(
      v.object({
        base_url: v.string(),
        app_slug: v.string(),
        client_id: v.string(),
        app_owner: v.optional(v.nullable(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubAppGhesDiscover: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubAppGhesAssign: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubAppGhesAssignWorkspaceIdInstallationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
