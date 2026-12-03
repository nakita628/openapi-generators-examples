import { os } from '@orpc/server'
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

export const getGoals = os
  .route({
    method: 'GET',
    path: '/goals',
    tags: ['Goals'],
    summary: 'Get goals',
    description: 'Returns compact goal records.',
    successDescription: 'Successfully retrieved the requested goals.',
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
      portfolio: v.optional(v.string()),
      project: v.optional(v.string()),
      is_workspace_level: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      team: v.optional(v.string()),
      workspace: v.optional(v.string()),
      time_periods: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(GoalCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoals = os
  .route({
    method: 'POST',
    path: '/goals',
    tags: ['Goals'],
    summary: 'Create a goal',
    description:
      'Creates a new goal in a workspace or team.\n\nReturns the full record of the newly created goal.',
    successStatus: 201,
    successDescription: 'Successfully created a new goal.',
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
      data: v.optional(GoalRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoalsGoalGid = os
  .route({
    method: 'GET',
    path: '/goals/{goal_gid}',
    tags: ['Goals'],
    summary: 'Get a goal',
    description: 'Returns the complete goal record for a single goal.',
    successDescription: 'Successfully retrieved the record for a single goal.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGoalsGoalGid = os
  .route({
    method: 'PUT',
    path: '/goals/{goal_gid}',
    tags: ['Goals'],
    summary: 'Update a goal',
    description:
      'An existing goal can be updated by making a PUT request on the URL for\nthat goal. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal record.',
    successDescription: 'Successfully updated the goal.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(GoalRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGoalsGoalGid = os
  .route({
    method: 'DELETE',
    path: '/goals/{goal_gid}',
    tags: ['Goals'],
    summary: 'Delete a goal',
    description:
      'A specific, existing goal can be deleted by making a DELETE request on the URL for that goal.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified goal.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidAddFollowers = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/addFollowers',
    tags: ['Goals'],
    summary: 'Add a collaborator to a goal',
    description:
      'Adds followers to a goal. Returns the goal the followers were added to.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
    successDescription: 'Successfully added users as collaborators.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(TaskAddFollowersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidAddSupportingRelationship = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/addSupportingRelationship',
    tags: ['Goal relationships'],
    summary: 'Add a supporting goal relationship',
    description:
      'Creates a goal relationship by adding a supporting resource to a given goal.\n\nReturns the newly created goal relationship record.',
    successDescription: 'Successfully created the goal relationship.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(GoalAddSupportingRelationshipRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalRelationshipResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoalsGoalGidParentGoals = os
  .route({
    method: 'GET',
    path: '/goals/{goal_gid}/parentGoals',
    tags: ['Goals'],
    summary: 'Get parent goals from a goal',
    description: 'Returns a compact representation of all of the parent goals of a goal.',
    successDescription: "Successfully retrieved the specified goal's parent goals.",
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
  .output(v.partial(v.object({ data: v.array(GoalCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidRemoveFollowers = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/removeFollowers',
    tags: ['Goals'],
    summary: 'Remove a collaborator from a goal',
    description:
      'Removes followers from a goal. Returns the goal the followers were removed from.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
    successDescription: 'Successfully removed users as collaborators.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(TaskAddFollowersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidRemoveSupportingRelationship = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/removeSupportingRelationship',
    tags: ['Goal relationships'],
    summary: 'Removes a supporting goal relationship',
    description: 'Removes a goal relationship for a given parent goal.',
    successDescription: 'Successfully removed the goal relationship.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(GoalRemoveSupportingRelationshipRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidSetMetric = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/setMetric',
    tags: ['Goals'],
    summary: 'Create a goal metric',
    description:
      'Creates and adds a goal metric to a specified goal. Note that this replaces an existing goal metric if one already exists.',
    successDescription: 'Successfully created a new goal metric.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(GoalMetricBaseSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGoalsGoalGidSetMetricCurrentValue = os
  .route({
    method: 'POST',
    path: '/goals/{goal_gid}/setMetricCurrentValue',
    tags: ['Goals'],
    summary: 'Update a goal metric',
    description:
      "Updates a goal's existing metric's `current_number_value` if one exists,\notherwise responds with a 400 status code.\n\nReturns the complete updated goal metric record.",
    successDescription: 'Successfully updated the goal metric.',
  })
  .input(
    v.object({
      goal_gid: v.string(),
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
      data: v.optional(GoalMetricCurrentValueRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: GoalResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
