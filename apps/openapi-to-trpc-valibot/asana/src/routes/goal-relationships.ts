import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        goal_relationship_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      v.object({
        goal_relationship_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
        data: v.optional(GoalRelationshipRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationships: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        supported_goal: v.string(),
        resource_subtype: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(
      v.partial(
        v.object({ data: v.array(GoalRelationshipCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
