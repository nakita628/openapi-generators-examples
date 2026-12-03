import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      project_membership_gid: z.string(),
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
                'access_level',
                'member',
                'member.name',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'project',
                'project.name',
                'project.resource_subtype',
                'user',
                'user.name',
                'write_access',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ProjectMembershipNormalResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
