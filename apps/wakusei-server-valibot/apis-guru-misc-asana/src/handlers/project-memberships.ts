import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProjectMembershipResponseSchema } from '../components'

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
    v.object({
      project_membership_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectMembershipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
