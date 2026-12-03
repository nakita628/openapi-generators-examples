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
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'is_active',
              'is_admin',
              'is_guest',
              'is_view_only',
              'user',
              'user.name',
              'user_task_list',
              'user_task_list.name',
              'user_task_list.owner',
              'user_task_list.workspace',
              'vacation_dates',
              'vacation_dates.end_on',
              'vacation_dates.start_on',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WorkspaceMembershipResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
