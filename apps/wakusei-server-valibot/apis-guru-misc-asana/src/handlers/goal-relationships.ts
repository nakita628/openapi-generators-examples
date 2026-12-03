import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
} from '../components'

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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      supported_goal: v.string(),
      resource_subtype: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(GoalRelationshipCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
    v.object({
      goal_relationship_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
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
    v.object({
      goal_relationship_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      data: v.optional(GoalRelationshipRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
