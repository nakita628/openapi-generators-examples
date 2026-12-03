import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUserIdForUsername = os
  .route({
    method: 'GET',
    path: '/user/id_for/{username}',
    tags: ['User'],
    summary: 'Get User ID',
    description:
      "Returns the unique `user_id` for the given `username`.\n\n**Note:** You can find the `username` from the user's/author's profile page URL. \n- **username**.medium.com\n- medium.com/@**username**\n",
  })
  .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })) }))
  .output(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Unique hash id of the user.'),
          v.metadata({ examples: ['1985b61817c3'] }),
        ),
      }),
    ),
  )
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
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
  .output(
    v.partial(
      v.object({
        allow_notes: v.boolean(),
        bio: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
            ],
          }),
        ),
        followers_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [450] }),
        ),
        following_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [4] }),
        ),
        fullname: v.pipe(v.string(), v.metadata({ examples: ['Nishu Jain'] })),
        has_list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
        image_url: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] }),
        ),
        is_book_author: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        is_suspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        is_writer_program_enrolled: v.boolean(),
        medium_member_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-24 16:05:46'] })),
        top_writer_in: v.array(v.pipe(v.string(), v.metadata({ examples: ['programming'] }))),
        twitter_username: v.pipe(v.string(), v.metadata({ examples: ['one_anachronism'] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })),
      }),
    ),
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
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
  .output(
    v.partial(
      v.object({
        associated_articles: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
        ),
      }),
    ),
  )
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
    v.object({
      user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        followers: v.array(v.pipe(v.string(), v.metadata({ examples: ['105e6602fb79'] }))),
        id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
      }),
    ),
  )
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
    v.object({
      user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        following: v.array(v.pipe(v.string(), v.metadata({ examples: ['c61f93eeb8a5'] }))),
        id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdInterests = os
  .route({
    method: 'GET',
    path: '/user/{user_id}/interests',
    tags: ['User'],
    summary: "Get User's Interests",
    description: 'Returns a list of tags that the given user follows.\n',
  })
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
  .output(
    v.partial(
      v.object({
        tags_followed: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['software-engineering'] })),
        ),
      }),
    ),
  )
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
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })) }))
  .output(
    v.partial(
      v.object({
        lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['95b41261bee0'] }))),
        user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })),
      }),
    ),
  )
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
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }))
  .output(
    v.partial(
      v.object({
        publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['bff2346ccdf1'] }))),
        user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
      }),
    ),
  )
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
  .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
  .output(
    v.partial(
      v.object({
        associated_articles: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
