import { os } from '@orpc/server'
import { type } from 'arktype'
import { NullableBooleanSchema, UpdateGroupResultSchema } from '../components'

export const postUpdateGroup = os
  .route({
    method: 'POST',
    path: '/UpdateGroup',
    description: 'Updates a group resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN that was generated upon creation.'),
      'FilterExpression?': type('string').describe(
        'The updated filter expression defining criteria by which to group traces.',
      ),
      'InsightsConfiguration?': type({
        'InsightsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
        'NotificationsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      }).describe('The structure containing configurations related to insights.'),
    }),
  )
  .output(UpdateGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
