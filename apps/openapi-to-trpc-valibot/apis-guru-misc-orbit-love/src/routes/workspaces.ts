import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesWorkspaceSlug: t.procedure
    .input(
      v.object({ workspace_slug: v.string(), include_orbit_level_counts: v.optional(v.boolean()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
