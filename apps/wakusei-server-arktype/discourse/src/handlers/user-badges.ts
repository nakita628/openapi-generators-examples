import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUserBadgesUsernameJson = os
  .route({
    method: 'GET',
    path: '/user-badges/{username}.json',
    tags: ['Badges', 'Users'],
    summary: 'List badges for a user',
    successDescription: 'success response',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      'badges?': type(
        type({
          id: 'number.integer',
          name: 'string',
          description: 'string',
          grant_count: 'number.integer',
          allow_title: 'boolean',
          multiple_grant: 'boolean',
          icon: 'string',
          image_url: 'string | null',
          listable: 'boolean',
          enabled: 'boolean',
          badge_grouping_id: 'number.integer',
          system: 'boolean',
          slug: 'string',
          manually_grantable: 'boolean',
          badge_type_id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      'badge_types?': type(
        type({ id: 'number.integer', name: 'string', sort_order: 'number.integer', '+': 'reject' }),
      ).array(),
      'granted_bies?': type(
        type({
          id: 'number.integer',
          username: 'string',
          name: 'string',
          avatar_template: 'string',
          flair_name: 'string | null',
          admin: 'boolean',
          moderator: 'boolean',
          trust_level: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      user_badges: type(
        type({
          id: 'number.integer',
          granted_at: 'string',
          grouping_position: 'number.integer',
          is_favorite: 'string | null',
          can_favorite: 'boolean',
          badge_id: 'number.integer',
          granted_by_id: 'number.integer',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
