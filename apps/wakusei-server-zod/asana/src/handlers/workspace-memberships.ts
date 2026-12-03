import { os } from '@orpc/server'
import * as z from 'zod'
import { WorkspaceMembershipResponseSchema } from '../components'

export const getWorkspaceMembershipsWorkspaceMembershipGid = os
  .route({
    method: 'GET',
    path: '/workspace_memberships/{workspace_membership_gid}',
    tags: ['Workspace memberships'],
    summary: 'Get a workspace membership',
    description: 'Returns the complete workspace record for a single workspace membership.',
    successDescription: 'Successfully retrieved the requested workspace membership.',
  })
  .input(
    z.object({
      workspace_membership_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
