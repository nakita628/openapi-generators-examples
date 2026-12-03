import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const goalRelationshipsRouter = t.router({
  getGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_relationship_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contribution_weight',
                'resource_subtype',
                'supported_goal',
                'supported_goal.name',
                'supported_goal.owner',
                'supported_goal.owner.name',
                'supporting_resource',
                'supporting_resource.name',
                'supporting_resource.resource_subtype',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(GoalRelationshipResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_relationship_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contribution_weight',
                'resource_subtype',
                'supported_goal',
                'supported_goal.name',
                'supported_goal.owner',
                'supported_goal.owner.name',
                'supporting_resource',
                'supporting_resource.name',
                'supporting_resource.resource_subtype',
              ]),
            ),
          ),
          data: Schema.optionalKey(GoalRelationshipRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(GoalRelationshipResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationships: t.procedure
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
          supported_goal: Schema.String,
          resource_subtype: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'contribution_weight',
                'offset',
                'path',
                'resource_subtype',
                'supported_goal',
                'supported_goal.name',
                'supported_goal.owner',
                'supported_goal.owner.name',
                'supporting_resource',
                'supporting_resource.name',
                'supporting_resource.resource_subtype',
                'uri',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(GoalRelationshipCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
