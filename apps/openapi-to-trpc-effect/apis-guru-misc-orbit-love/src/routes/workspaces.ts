import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesWorkspaceSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          include_orbit_level_counts: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
