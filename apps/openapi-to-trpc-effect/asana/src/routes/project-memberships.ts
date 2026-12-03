import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProjectMembershipNormalResponseSchema } from '../components'

const t = initTRPC.create()

export const projectMembershipsRouter = t.router({
  getProjectMembershipsProjectMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ProjectMembershipNormalResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
