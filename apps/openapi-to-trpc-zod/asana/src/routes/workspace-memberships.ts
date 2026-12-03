import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WorkspaceMembershipResponseSchema } from '../components'

const t = initTRPC.create()

export const workspaceMembershipsRouter = t.router({
  getWorkspaceMembershipsWorkspaceMembershipGid: t.procedure
    .input(
      z.object({
        workspace_membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
