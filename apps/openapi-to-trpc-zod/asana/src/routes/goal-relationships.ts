import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        goal_relationship_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      z.object({
        goal_relationship_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: GoalRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationships: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        supported_goal: z.string(),
        resource_subtype: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GoalRelationshipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
