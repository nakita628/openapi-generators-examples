import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUserBadgesUsernameJson = os
  .route({
    method: 'GET',
    path: '/user-badges/{username}.json',
    tags: ['Badges', 'Users'],
    summary: 'List badges for a user',
    successDescription: 'success response',
  })
  .input(v.object({ username: v.string() }))
  .output(
    v.strictObject({
      badge_types: v.optional(
        v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            sort_order: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      badges: v.optional(
        v.array(
          v.strictObject({
            allow_title: v.boolean(),
            badge_grouping_id: v.pipe(v.number(), v.integer()),
            badge_type_id: v.pipe(v.number(), v.integer()),
            description: v.string(),
            enabled: v.boolean(),
            grant_count: v.pipe(v.number(), v.integer()),
            icon: v.string(),
            id: v.pipe(v.number(), v.integer()),
            image_url: v.nullable(v.string()),
            listable: v.boolean(),
            manually_grantable: v.boolean(),
            multiple_grant: v.boolean(),
            name: v.string(),
            slug: v.string(),
            system: v.boolean(),
          }),
        ),
      ),
      granted_bies: v.optional(
        v.array(
          v.strictObject({
            admin: v.boolean(),
            avatar_template: v.string(),
            flair_name: v.nullable(v.string()),
            id: v.pipe(v.number(), v.integer()),
            moderator: v.boolean(),
            name: v.string(),
            trust_level: v.pipe(v.number(), v.integer()),
            username: v.string(),
          }),
        ),
      ),
      user_badges: v.array(
        v.strictObject({
          badge_id: v.pipe(v.number(), v.integer()),
          can_favorite: v.boolean(),
          granted_at: v.string(),
          granted_by_id: v.pipe(v.number(), v.integer()),
          grouping_position: v.pipe(v.number(), v.integer()),
          id: v.pipe(v.number(), v.integer()),
          is_favorite: v.nullable(v.string()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
