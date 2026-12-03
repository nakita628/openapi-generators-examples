import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectMembershipNormalResponseSchema } from '../components'

const t = initTRPC.create()

export const projectMembershipsRouter = t.router({
  getProjectMembershipsProjectMembershipGid: t.procedure
    .input(
      z.object({
        project_membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectMembershipNormalResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
