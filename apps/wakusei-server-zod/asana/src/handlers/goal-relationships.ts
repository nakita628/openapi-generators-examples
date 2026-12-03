import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  NextPageSchema,
} from '../components'

export const getGoalRelationshipsGoalRelationshipGid = os
  .route({
    method: 'GET',
    path: '/goal_relationships/{goal_relationship_gid}',
    tags: ['Goal relationships'],
    summary: 'Get a goal relationship',
    description:
      'Returns the complete updated goal relationship record for a single goal relationship.',
    successDescription: 'Successfully retrieved the record for the goal relationship.',
  })
  .input(
    z.object({
      goal_relationship_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGoalRelationshipsGoalRelationshipGid = os
  .route({
    method: 'PUT',
    path: '/goal_relationships/{goal_relationship_gid}',
    tags: ['Goal relationships'],
    summary: 'Update a goal relationship',
    description:
      'An existing goal relationship can be updated by making a PUT request on the URL for\nthat goal relationship. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal relationship record.',
    successDescription: 'Successfully updated the goal relationship.',
  })
  .input(
    z.object({
      goal_relationship_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          ),
        )
        .exactOptional(),
      data: GoalRelationshipRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoalRelationships = os
  .route({
    method: 'GET',
    path: '/goal_relationships',
    tags: ['Goal relationships'],
    summary: 'Get goal relationships',
    description: 'Returns compact goal relationship records.',
    successDescription: 'Successfully retrieved the requested goal relationships.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      supported_goal: z.string(),
      resource_subtype: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
