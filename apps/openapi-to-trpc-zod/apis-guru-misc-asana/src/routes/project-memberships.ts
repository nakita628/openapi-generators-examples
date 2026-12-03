import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectMembershipResponseSchema } from '../components'

const t = initTRPC.create()

export const projectMembershipsRouter = t.router({
  getProjectMembershipsProjectMembershipGid: t.procedure
    .input(
      z.object({
        project_membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectMembershipResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
