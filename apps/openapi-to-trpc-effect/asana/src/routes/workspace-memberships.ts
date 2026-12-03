import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WorkspaceMembershipResponseSchema } from '../components'

const t = initTRPC.create()

export const workspaceMembershipsRouter = t.router({
  getWorkspaceMembershipsWorkspaceMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(WorkspaceMembershipResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
