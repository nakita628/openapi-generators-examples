import { os } from '@orpc/server'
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
    z.object({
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      portfolio: z.string().exactOptional(),
      project: z.string().exactOptional(),
      is_workspace_level: z.stringbool().exactOptional(),
      team: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      time_periods: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() }))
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
    z.object({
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      data: GoalRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: GoalRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: TaskAddFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: GoalAddSupportingRelationshipRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: TaskAddFollowersRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: GoalRemoveSupportingRelationshipRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: GoalMetricBaseSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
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
    z.object({
      goal_gid: z.string(),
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
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: GoalMetricCurrentValueRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: GoalResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
