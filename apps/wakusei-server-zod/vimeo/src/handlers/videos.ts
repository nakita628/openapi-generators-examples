import { os } from '@orpc/server'
import * as z from 'zod'

export const getVideos = os
  .route({
    method: 'GET',
    path: '/videos',
    tags: ['Videos\\Essentials'],
    summary: 'Search for videos',
    description: 'This method returns all the videos that match custom search criteria.',
    successDescription: 'The search results were returned.',
  })
  .input(
    z.object({
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z
        .enum([
          'CC',
          'CC-BY',
          'CC-BY-NC',
          'CC-BY-NC-ND',
          'CC-BY-NC-SA',
          'CC-BY-ND',
          'CC-BY-SA',
          'CC0',
          'categories',
          'duration',
          'in-progress',
          'minimum_likes',
          'trending',
          'upload_date',
        ])
        .exactOptional(),
      links: z
        .string()
        .meta({ examples: ['https://vimeo.com/122375452,https://vimeo.com/273576296'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z.string().meta({ examples: ['staff picks'] }),
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays', 'relevant'])
        .exactOptional(),
      uris: z
        .string()
        .meta({ examples: ['/videos/122375452,/videos/273576296'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}',
    tags: ['Videos\\Essentials'],
    summary: 'Get a specific video',
    description: 'This method returns a single video.',
    successDescription: 'The video was returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}',
    tags: ['Videos\\Essentials'],
    summary: 'Delete a video',
    description: 'This method deletes the specified video.',
    successStatus: 204,
    successDescription: 'The video was deleted.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoId = os
  .route({
    method: 'PATCH',
    path: '/videos/{video_id}',
    tags: ['Videos\\Essentials'],
    summary: 'Edit a video',
    description: 'This method edits the specified video.',
    successDescription: 'The video was edited.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdAvailableAlbums = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/available_albums',
    tags: ['Albums\\Videos'],
    summary: 'Get all the albums to which a user can add or remove a specific video',
    successDescription: 'The albums were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdAvailableChannels = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/available_channels',
    tags: ['Channels\\Videos'],
    summary: 'Get all the channels to which a user can add or remove a specific video',
    description: 'Information about this method appears below.',
    successDescription: 'The channels were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCategories = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/categories',
    tags: ['Categories\\Videos'],
    summary: 'Get all the categories to which a video belongs',
    description: 'This method gets all the categories that contain a particular video.',
    successDescription: 'The categories were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdCategories = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/categories',
    tags: ['Categories\\Videos'],
    summary: 'Suggest categories for a video',
    description:
      'With this method, you can suggest up to two categories and one subcategory for a video. Vimeo makes the final determination about whether the video\nbelongs in these categories.',
    successStatus: 201,
    successDescription: 'The categories were suggested.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdComments = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/comments',
    tags: ['Videos\\Comments'],
    summary: 'Get all the comments on a video',
    description: 'This method returns all the comments on the specified video.',
    successDescription: 'The comments were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdComments = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/comments',
    tags: ['Videos\\Comments'],
    summary: 'Add a comment to a video',
    description: 'This method adds a comment to the specified video.',
    successStatus: 201,
    successDescription: 'The comment was added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/comments/{comment_id}',
    tags: ['Videos\\Comments'],
    summary: 'Get a specific video comment',
    description: 'This method returns the specified comment on a video.',
    successDescription: 'The comment was returned.',
  })
  .input(
    z.object({
      comment_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/comments/{comment_id}',
    tags: ['Videos\\Comments'],
    summary: 'Delete a video comment',
    description: 'This method deletes the specified comment from a video.',
    successStatus: 204,
    successDescription: 'The comment was deleted.',
  })
  .input(
    z.object({
      comment_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdCommentsCommentId = os
  .route({
    method: 'PATCH',
    path: '/videos/{video_id}/comments/{comment_id}',
    tags: ['Videos\\Comments'],
    summary: 'Edit a video comment',
    description: 'This method edits the specified comment on a video.',
    successDescription: 'The comment was edited.',
  })
  .input(
    z.object({
      comment_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCommentsCommentIdReplies = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/comments/{comment_id}/replies',
    tags: ['Videos\\Comments'],
    summary: 'Get all the replies to a video comment',
    description: 'This method returns all the replies to the specified video comment.',
    successDescription: 'The replies were returned.',
  })
  .input(
    z.object({
      comment_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdCommentsCommentIdReplies = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/comments/{comment_id}/replies',
    tags: ['Videos\\Comments'],
    summary: 'Add a reply to a video comment',
    description: 'This method adds a reply to the specified video comment.',
    successStatus: 201,
    successDescription: 'The reply was added.',
  })
  .input(
    z.object({
      comment_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCredits = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/credits',
    tags: ['Videos\\Credits'],
    summary: 'Get all the credited users in a video',
    description: 'This method returns all the credited users in a video.',
    successDescription: 'The credited users were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      query: z
        .string()
        .meta({ examples: ['Stop motion'] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdCredits = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/credits',
    tags: ['Videos\\Credits'],
    summary: 'Credit a user in a video',
    description: 'This method adds a user credit to a video.',
    successStatus: 201,
    successDescription: 'The credit was added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdCreditsCreditId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/credits/{credit_id}',
    tags: ['Videos\\Credits'],
    summary: 'Get a specific credited user in a video',
    description: 'This method returns a single credited user in a video.',
    successDescription: 'The credit was returned.',
  })
  .input(
    z.object({
      credit_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdCreditsCreditId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/credits/{credit_id}',
    tags: ['Videos\\Credits'],
    summary: 'Delete the credit for a user in a video',
    description: 'This method deletes the specified user credit from a video.',
    successStatus: 204,
    successDescription: 'The credit was deleted.',
  })
  .input(
    z.object({
      credit_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdCreditsCreditId = os
  .route({
    method: 'PATCH',
    path: '/videos/{video_id}/credits/{credit_id}',
    tags: ['Videos\\Credits'],
    summary: 'Edit the credit for a user in a video',
    description: 'This method edits the specified user credit in a video.',
    successDescription: 'The credit was edited.',
  })
  .input(
    z.object({
      credit_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdLikes = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/likes',
    tags: ['Likes\\Essentials'],
    summary: 'Get all the users who have liked a video',
    description: 'This method gets all the users who have liked a particular video.',
    successDescription: 'The users were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
      sort: z.enum(['alphabetical', 'date']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdPictures = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/pictures',
    tags: ['Videos\\Thumbnails'],
    summary: 'Get all the thumbnails of a video',
    description: 'This method returns all the thumbnail images of the specified video.',
    successDescription: 'The thumbnails were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdPictures = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/pictures',
    tags: ['Videos\\Thumbnails'],
    summary: 'Add a video thumbnail',
    description: 'This method adds a thumbnail image to the specified video.',
    successStatus: 201,
    successDescription: 'The thumbnail was created.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdPicturesPictureId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/pictures/{picture_id}',
    tags: ['Videos\\Thumbnails'],
    summary: 'Get a specific video thumbnail',
    description: 'This method returns a single thumbnail image from the specified video.',
    successDescription: 'The thumbnail was returned.',
  })
  .input(
    z.object({
      picture_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdPicturesPictureId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/pictures/{picture_id}',
    tags: ['Videos\\Thumbnails'],
    summary: 'Delete a video thumbnail',
    description: 'This method deletes the specified thumbnail image from a video.',
    successStatus: 204,
    successDescription: 'The thumbnail was deleted.',
  })
  .input(
    z.object({
      picture_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdPicturesPictureId = os
  .route({
    method: 'PATCH',
    path: '/videos/{video_id}/pictures/{picture_id}',
    tags: ['Videos\\Thumbnails'],
    summary: 'Edit a video thumbnail',
    description: 'This method edits the specified video thumbnail image.',
    successDescription: 'The thumbnail was edited.',
  })
  .input(
    z.object({
      picture_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdPresetsPresetId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/presets/{preset_id}',
    tags: ['Embed Presets\\Videos'],
    summary: 'Check if an embed preset has been added to a video',
    description:
      'This method determines whether the specified video uses a particular embed preset.',
    successStatus: 204,
    successDescription: 'The embed preset has been added to the video.',
  })
  .input(
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdPresetsPresetId = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/presets/{preset_id}',
    tags: ['Embed Presets\\Videos'],
    summary: 'Add an embed preset to a video',
    description: 'This method assigns an embed preset to the specified video.',
    successStatus: 204,
    successDescription: 'The embed preset was assigned.',
  })
  .input(
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdPresetsPresetId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/presets/{preset_id}',
    tags: ['Embed Presets\\Videos'],
    summary: 'Remove an embed preset from a video',
    description: 'This method removes the embed preset from the specified video.',
    successStatus: 204,
    successDescription: 'The embed preset was removed.',
  })
  .input(
    z.object({
      preset_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdPrivacyDomains = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/privacy/domains',
    tags: ['Videos\\Embed privacy'],
    summary: "Get all the domains on a video's whitelist",
    description: "This method returns all the domains on the specified video's whitelist.",
    successDescription: 'The domains were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdPrivacyDomainsDomain = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/privacy/domains/{domain}',
    tags: ['Videos\\Embed privacy'],
    summary: "Add a domain to a video's whitelist",
    description: "This method adds the specified domain to a video's whitelist.",
    successStatus: 204,
    successDescription: 'The video is now embeddable on the domain.',
  })
  .input(
    z.object({
      domain: z.string().meta({ examples: ['example.com'] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdPrivacyDomainsDomain = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/privacy/domains/{domain}',
    tags: ['Videos\\Embed privacy'],
    summary: "Remove a domain from a video's whitelist",
    description: "This method removes the specified domain from a video's whitelist.",
    successStatus: 204,
    successDescription: 'The domain was removed.',
  })
  .input(
    z.object({
      domain: z.string().meta({ examples: ['example.com'] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdPrivacyUsers = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/privacy/users',
    tags: ['Videos\\Viewing privacy'],
    summary: 'Get all the users who can view a private video',
    description:
      'This method returns all the users who have access to the specified private video.',
    successDescription: 'The users were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdPrivacyUsers = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/privacy/users',
    tags: ['Videos\\Viewing privacy'],
    summary: 'Permit a list of users to view a private video',
    description:
      'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
    successDescription: 'The users can now view the private video.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdPrivacyUsersUserId = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/privacy/users/{user_id}',
    tags: ['Videos\\Viewing privacy'],
    summary: 'Permit a specific user to view a private video',
    description: 'This method gives a single user permission to view the specified private video.',
    successDescription: 'The user can now view the private video.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdPrivacyUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/privacy/users/{user_id}',
    tags: ['Videos\\Viewing privacy'],
    summary: 'Restrict a user from viewing a private video',
    description: 'This method prevents a user from being able to view the specified private video.',
    successStatus: 204,
    successDescription: 'The user was disallowed from viewing the private video.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [152184] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdTags = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/tags',
    tags: ['Videos\\Tags'],
    summary: 'Get all the tags of a video',
    description: 'This method returns all the tags associated with a video.',
    successDescription: 'The tags were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdTags = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/tags',
    tags: ['Videos\\Tags'],
    summary: 'Add a list of tags to a video',
    description: 'This method adds multiple tags to the specified video.',
    successDescription: 'The tags were added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdTagsWord = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/tags/{word}',
    tags: ['Videos\\Tags'],
    summary: 'Check if a tag has been added to a video',
    description: 'This method determines whether a particular tag has been added to a video.',
    successDescription: 'The tag has been added to the video.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      word: z.string().meta({ examples: ['awesome'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVideosVideoIdTagsWord = os
  .route({
    method: 'PUT',
    path: '/videos/{video_id}/tags/{word}',
    tags: ['Videos\\Tags'],
    summary: 'Add a specific tag to a video',
    description: 'This method adds a single tag to the specified video.',
    successDescription: 'The tag was added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      word: z.string().meta({ examples: ['awesome'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdTagsWord = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/tags/{word}',
    tags: ['Videos\\Tags'],
    summary: 'Remove a tag from a video',
    description: 'This method removes the specified tag from a video.',
    successStatus: 204,
    successDescription: 'The tag was deleted.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      word: z.string().meta({ examples: ['awesome'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdTexttracks = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/texttracks',
    tags: ['Videos\\Text tracks'],
    summary: 'Get all the text tracks of a video',
    description: 'This method returns all the text tracks of the specified video.',
    successDescription: 'The text tracks were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdTexttracks = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/texttracks',
    tags: ['Videos\\Text tracks'],
    summary: 'Add a text track to a video',
    description:
      'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
    successStatus: 201,
    successDescription: 'The text track was added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdTexttracksTexttrackId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/texttracks/{texttrack_id}',
    tags: ['Videos\\Text tracks'],
    summary: 'Get a specific text track',
    description: 'This method returns a single text track from the specified video.',
    successDescription: 'The text track was returned.',
  })
  .input(
    z.object({
      texttrack_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVideosVideoIdTexttracksTexttrackId = os
  .route({
    method: 'DELETE',
    path: '/videos/{video_id}/texttracks/{texttrack_id}',
    tags: ['Videos\\Text tracks'],
    summary: 'Delete a text track',
    description: 'This method deletes the specified text track from a video.',
    successStatus: 204,
    successDescription: 'The text track was deleted.',
  })
  .input(
    z.object({
      texttrack_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVideosVideoIdTexttracksTexttrackId = os
  .route({
    method: 'PATCH',
    path: '/videos/{video_id}/texttracks/{texttrack_id}',
    tags: ['Videos\\Text tracks'],
    summary: 'Edit a text track',
    description: 'This method edits the specified text track.',
    successDescription: 'The text track was edited.',
  })
  .input(
    z.object({
      texttrack_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdTimelinethumbnails = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/timelinethumbnails',
    tags: ['Embed Presets\\Videos'],
    summary: 'Add a new timeline event thumbnail to a video',
    description: 'This method adds a timeline event thumbnail to the specified video.',
    successStatus: 201,
    successDescription: 'The timeline event thumbnail was created.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdTimelinethumbnailsThumbnailId = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/timelinethumbnails/{thumbnail_id}',
    tags: ['Embed Presets\\Videos'],
    summary: 'Get a timeline event thumbnail',
    description:
      'This method returns a single timeline event thumbnail that belongs to the specified video.',
    successDescription: 'The timeline event thumbnail was returned.',
  })
  .input(
    z.object({
      thumbnail_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [12345] }),
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideosVideoIdVersions = os
  .route({
    method: 'POST',
    path: '/videos/{video_id}/versions',
    tags: ['Videos\\Versions'],
    summary: 'Add a version to a video',
    description: 'This method adds a version to the specified video.',
    successStatus: 201,
    successDescription: 'The version was added.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideosVideoIdVideos = os
  .route({
    method: 'GET',
    path: '/videos/{video_id}/videos',
    tags: ['Videos\\Recommendations'],
    summary: 'Get all the related videos of a video',
    description: 'This method returns all the related videos of a particular video.',
    successDescription: 'The related videos were returned.',
  })
  .input(
    z.object({
      video_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [258684937] }),
      filter: z.literal('related').exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
