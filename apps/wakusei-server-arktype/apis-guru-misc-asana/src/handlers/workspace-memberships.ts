import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      workspace_membership_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': WorkspaceMembershipResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
