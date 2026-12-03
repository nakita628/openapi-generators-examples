import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      workspace_membership_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: WorkspaceMembershipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
