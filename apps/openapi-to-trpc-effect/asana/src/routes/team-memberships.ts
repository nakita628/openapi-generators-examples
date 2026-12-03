import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NextPageSchema, TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'is_admin',
                'is_guest',
                'is_limited_access',
                'team',
                'team.name',
                'user',
                'user.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(TeamMembershipCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'is_admin',
                'is_guest',
                'is_limited_access',
                'offset',
                'path',
                'team',
                'team.name',
                'uri',
                'user',
                'user.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(TeamMembershipCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
