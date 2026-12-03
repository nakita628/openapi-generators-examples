import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        portfolio: z.string().exactOptional(),
        project: z.string().exactOptional(),
        is_workspace_level: z.boolean().exactOptional(),
        team: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        time_periods: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoals: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        data: GoalRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGid: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalsGoalGid: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: GoalRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGoalsGoalGid: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddFollowers: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddSupportingRelationship: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: GoalAddSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGidParentGoals: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveFollowers: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveSupportingRelationship: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: GoalRemoveSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetric: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: GoalMetricBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetricCurrentValue: t.procedure
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: GoalMetricCurrentValueRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
