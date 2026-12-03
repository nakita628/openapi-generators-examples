import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const goalRelationshipsRouter = t.router({
  getGoalRelationships: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        supported_goal: v.string(),
        resource_subtype: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(GoalRelationshipCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      v.object({
        goal_relationship_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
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
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(GoalRelationshipRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
