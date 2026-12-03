import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProjectMembershipNormalResponseSchema } from '../components'

const t = initTRPC.create()

export const projectMembershipsRouter = t.router({
  getProjectMembershipsProjectMembershipGid: t.procedure
    .input(
      v.object({
        project_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
      }),
    )
    .output(v.partial(v.object({ data: ProjectMembershipNormalResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
