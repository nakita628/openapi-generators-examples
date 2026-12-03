import { os } from '@orpc/server'
import * as z from 'zod'

export const postComments = os
  .route({
    method: 'POST',
    path: '/comments',
    tags: ['Comments'],
    summary: 'Post a comment',
    description:
      '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new comment to a movie, show, season, episode, or list. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| item <span style="color:red;">*</a> | object | | `movie`, `show`, `season`, `episode`, or `list` object. (see examples &#8594;) |\n| `comment` <span style="color:red;">*</a> | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |\n| `sharing`  | object | | Control sharing to any connected social networks. (see below &#8595;) |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n| `medium` | boolean |',
    successStatus: 201,
  })
  .input(
    z
      .object({
        comment: z.string().exactOptional(),
        movie: z
          .object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              })
              .exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          })
          .exactOptional(),
        sharing: z
          .object({
            medium: z.boolean().exactOptional(),
            tumblr: z.boolean().exactOptional(),
            twitter: z.boolean().exactOptional(),
          })
          .exactOptional(),
        spoiler: z.boolean().exactOptional(),
      })
      .meta({
        examples: [
          {
            comment: "Oh, I wasn't really listening.",
            movie: {
              ids: {
                imdb: 'tt2015381',
                slug: 'guardians-of-the-galaxy-2014',
                tmdb: 118340,
                trakt: 28,
              },
              title: 'Guardians of the Galaxy',
              year: 2014,
            },
            sharing: { medium: true, tumblr: false, twitter: true },
            spoiler: false,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsRecentCommentTypeType = os
  .route({
    method: 'GET',
    path: '/comments/recent/{comment_type}/{type}',
    tags: ['Comments'],
    summary: 'Get recently created comments',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently written comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
  })
  .input(
    z.object({
      comment_type: z.enum(['all', 'reviews', 'shouts']),
      type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      include_replies: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsTrendingCommentTypeType = os
  .route({
    method: 'GET',
    path: '/comments/trending/{comment_type}/{type}',
    tags: ['Comments'],
    summary: 'Get trending comments',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns all comments with the most likes and replies over the last 7 days. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
  })
  .input(
    z.object({
      comment_type: z.enum(['all', 'reviews', 'shouts']),
      type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      include_replies: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsUpdatesCommentTypeType = os
  .route({
    method: 'GET',
    path: '/comments/updates/{comment_type}/{type}',
    tags: ['Comments'],
    summary: 'Get recently updated comments',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#128513; Emojis\n\nReturns the most recently updated comments across all of Trakt. You can optionally filter by the `comment_type` and media `type` to limit what gets returned. If you want to `include_replies` that will return replies in place alongside top level comments.',
  })
  .input(
    z.object({
      comment_type: z.enum(['all', 'reviews', 'shouts']),
      type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
      include_replies: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsId = os
  .route({
    method: 'GET',
    path: '/comments/{id}',
    tags: ['Comments'],
    summary: 'Get a comment or reply',
    description:
      '####  &#128513; Emojis\n\nReturns a single comment and indicates how many replies it has. Use [**/comments/:id/replies**](/reference/comments/replies/) to get the actual replies.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommentsId = os
  .route({
    method: 'PUT',
    path: '/comments/{id}',
    tags: ['Comments'],
    summary: 'Update a comment or reply',
    description:
      '#### &#128274; OAuth Required &#128513; Emojis\n\nUpdate a single comment. The OAuth user must match the author of the comment in order to update it. If not, a `401` HTTP status is returned.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` | string |  | Text for the comment. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
  })
  .input(
    z.object({
      id: z.string(),
      comment: z.string().exactOptional(),
      spoiler: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommentsId = os
  .route({
    method: 'DELETE',
    path: '/comments/{id}',
    tags: ['Comments'],
    summary: 'Delete a comment or reply',
    description:
      '#### &#128274; OAuth Required\n\nDelete a single comment. The OAuth user must match the author of the comment in order to delete it. If not, a `401` HTTP status code is returned. The comment must also be less than 2 weeks old or have 0 replies. If not, a `409` HTTP status is returned.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsIdItem = os
  .route({
    method: 'GET',
    path: '/comments/{id}/item',
    tags: ['Comments'],
    summary: 'Get the attached media item',
    description:
      '#### &#10024; Extended Info\n\nReturns the media item this comment is attached to. The media type can be `movie`, `show`, `season`, `episode`, or `list` and it also returns the standard media object for that media type.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommentsIdLike = os
  .route({
    method: 'POST',
    path: '/comments/{id}/like',
    tags: ['Comments'],
    summary: 'Like a comment',
    description:
      '#### &#128274; OAuth Required\n\nVotes help determine popular comments. Only one like is allowed per comment per user.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommentsIdLike = os
  .route({
    method: 'DELETE',
    path: '/comments/{id}/like',
    tags: ['Comments'],
    summary: 'Remove like on a comment',
    description: '#### &#128274; OAuth Required\n\nRemove a like on a comment.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsIdLikes = os
  .route({
    method: 'GET',
    path: '/comments/{id}/likes',
    tags: ['Comments'],
    summary: 'Get all users who liked a comment',
    description:
      '#### &#128196; Pagination\n\nReturns all users who liked a comment. If you only need the `replies` count, the main `comment` object already has that, so no need to use this method.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommentsIdReplies = os
  .route({
    method: 'GET',
    path: '/comments/{id}/replies',
    tags: ['Comments'],
    summary: 'Get replies for a comment',
    description:
      '#### &#128196; Pagination &#128513; Emojis\n\nReturns all replies for a comment. It is possible these replies could have replies themselves, so in that case you would just call [**/comments/:id/replies**](/reference/comments/replies/) again with the new comment `id`.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommentsIdReplies = os
  .route({
    method: 'POST',
    path: '/comments/{id}/replies',
    tags: ['Comments'],
    summary: 'Post a reply for a comment',
    description:
      '#### &#128274; OAuth Required &#128513; Emojis\n\nAdd a new reply to an existing comment. Make sure to allow and encourage *spoilers* to be indicated in your app and follow the rules listed above.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `comment` <span style="color:red;">*</a> | string |  | Text for the reply. |\n| `spoiler` | boolean | `false` | Is this a spoiler? |',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      comment: z.string().exactOptional(),
      spoiler: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
