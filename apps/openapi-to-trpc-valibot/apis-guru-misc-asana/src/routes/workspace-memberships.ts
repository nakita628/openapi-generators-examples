import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WorkspaceMembershipResponseSchema } from '../components'

const t = initTRPC.create()

export const workspaceMembershipsRouter = t.router({
  getWorkspaceMembershipsWorkspaceMembershipGid: t.procedure
    .input(
      v.object({
        workspace_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: WorkspaceMembershipResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
