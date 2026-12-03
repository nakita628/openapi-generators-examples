import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  GoalAddSupportingRelationshipRequestSchema,
  GoalCompactSchema,
  GoalMetricBaseSchema,
  GoalMetricCurrentValueRequestSchema,
  GoalRelationshipResponseSchema,
  GoalRemoveSupportingRelationshipRequestSchema,
  GoalRequestSchema,
  GoalResponseSchema,
  TaskAddFollowersRequestSchema,
} from '../components'

const t = initTRPC.create()

export const goalsRouter = t.router({
  getGoals: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          portfolio: v.string(),
          project: v.string(),
          is_workspace_level: v.boolean(),
          team: v.string(),
          workspace: v.string(),
          time_periods: v.array(v.string()),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(GoalCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoals: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          data: GoalRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGid: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalsGoalGid: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGoalsGoalGid: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddFollowers: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskAddFollowersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddSupportingRelationship: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalAddSupportingRelationshipRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGidParentGoals: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(GoalCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveFollowers: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(TaskAddFollowersRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveSupportingRelationship: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalRemoveSupportingRelationshipRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetric: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalMetricBaseSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetricCurrentValue: t.procedure
    .input(
      v.object({
        goal_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalMetricCurrentValueRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
