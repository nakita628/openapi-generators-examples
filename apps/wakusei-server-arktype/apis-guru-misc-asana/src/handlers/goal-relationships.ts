import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      supported_goal: type('string'),
      'resource_subtype?': type('string'),
    }),
  )
  .output(type({ 'data?': type(GoalRelationshipCompactSchema).array() }))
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
    type({
      goal_relationship_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': GoalRelationshipResponseSchema }))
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
    type({
      goal_relationship_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': GoalRelationshipRequestSchema,
    }),
  )
  .output(type({ 'data?': GoalRelationshipResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
