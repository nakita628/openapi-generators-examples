import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUserIdForUsername = os
  .route({
    method: 'GET',
    path: '/user/id_for/{username}',
    tags: ['User'],
    summary: 'Get User ID',
    description:
      "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
  })
  .input(type({ username: type('string') }))
  .output(type({ 'id?': type('string').describe('Unique hash id of the user.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({
    method: 'GET',
    path: '/user/{user_id}',
    tags: ['User'],
    summary: 'Get User Info',
    description:
      "Returns user related information like *Full name, Bio, Followers count, Following count, Twitter username, Profile-image URL, User ID, etc...* \n\nIt takes `user_id` as the path parameter.\n\n**Note:** If you don't know the `user_id`, then you can get it from the endpoint\\\n'/user/id_for/{`username`}'.\n",
  })
  .input(type({ user_id: type('string') }))
  .output(
    type({
      'allow_notes?': 'boolean',
      'bio?': 'string',
      'followers_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'following_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'fullname?': 'string',
      'has_list?': 'boolean',
      'id?': 'string',
      'image_url?': 'string',
      'is_book_author?': 'boolean',
      'is_suspended?': 'boolean',
      'is_writer_program_enrolled?': 'boolean',
      'medium_member_at?': 'string',
      'top_writer_in?': 'string[]',
      'twitter_username?': 'string',
      'username?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdArticles = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/articles',
    tags: ['User'],
    summary: "Get User's Articles",
    description: 'Returns the list of articles (`article_ids`) written by the user.\n',
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'associated_articles?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdFollowers = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/followers',
    tags: ['User'],
    summary: 'Get User Followers',
    description:
      "Returns the list of `user_ids` of the user's followers.\n\n**Note:** The length of this followers' list might be different from what you get in  the \"Get User Info\" Endpoint. It's because, this list doesn't include Medium Users who  left the platform.\nIf you really need the exact followers' count, use this endpoint to get the followers'  list and take its length as the exact followers' count\n",
  })
  .input(
    type({
      user_id: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'followers?': 'string[]', 'id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdFollowing = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/following',
    tags: ['User'],
    summary: 'Get User Following',
    description:
      "Returns the list of `user_ids` of the user's followings.\n\n**Note:** Currently, this list does not contain the `publication_ids` of the publications that the user is following.\n",
  })
  .input(
    type({
      user_id: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'following?': 'string[]', 'id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdInterests = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/interests',
    tags: ['User'],
    summary: "Get User's Interests",
    description: 'Returns a list of tags that the given user follows.\n',
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'tags_followed?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdLists = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/lists',
    tags: ['User'],
    summary: "Get User's Lists",
    description:
      'Returns an array of `list_ids` created by the user.\n\n**Note:** You can check whether the use has created lists or not beforehand. Check the  `has_list` attribute in the "Article Info" endpoint.\n',
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'lists?': 'string[]', 'user_id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPublications = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/publications',
    tags: ['User'],
    summary: "Get User's Publications",
    description:
      'Returns a list of `publication_ids` where the user is the editor and/or creator.\n',
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'publications?': 'string[]', 'user_id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdTopArticles = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/top_articles',
    tags: ['User'],
    summary: "Get User's Top Articles",
    description:
      "Returns a list of `article_ids` of the top 10 articles on the user's profile, for a given `user_id`.\n",
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'associated_articles?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
