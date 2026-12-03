import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProjectMembershipNormalResponseSchema } from '../components'

export const getProjectMembershipsProjectMembershipGid = os
  .route({
    method: 'GET',
    path: '/project_memberships/{project_membership_gid}',
    tags: ['Project memberships'],
    summary: 'Get a project membership',
    description: 'Returns the complete project record for a single project membership.',
    successDescription: 'Successfully retrieved the requested project membership.',
  })
  .input(
    type({
      project_membership_gid: type('string'),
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
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'access_level' | 'member' | 'member.name' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'project' | 'project.name' | 'project.resource_subtype' | 'user' | 'user.name' | 'write_access'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': ProjectMembershipNormalResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
