import { os } from '@orpc/server'
import * as z from 'zod'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups\\Essentials'],
    summary: 'Get all groups',
    successDescription: 'The groups were returned.',
  })
  .input(
    z.object({
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('featured').exactOptional(),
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
      sort: z.enum(['alphabetical', 'date', 'followers', 'relevant', 'videos']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups\\Essentials'],
    summary: 'Create a group',
    successDescription: 'The group was created.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}',
    tags: ['Groups\\Essentials'],
    summary: 'Get a specific group',
    successDescription: 'The group was returned.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/groups/{group_id}',
    tags: ['Groups\\Essentials'],
    summary: 'Delete a group',
    successStatus: 204,
    successDescription: 'The group was deleted.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/users',
    tags: ['Groups\\Users'],
    summary: 'Get all the members of a group',
    successDescription: 'The members were returned.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('moderators').exactOptional(),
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

export const getGroupsGroupIdVideos = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/videos',
    tags: ['Groups\\Videos'],
    summary: 'Get all the videos in a group',
    successDescription: 'The videos were returned.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
      direction: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      filter: z.literal('embeddable').exactOptional(),
      filter_embeddable: z
        .stringbool()
        .meta({ examples: ['true'] })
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
      sort: z
        .enum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdVideosVideoId = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/videos/{video_id}',
    tags: ['Groups\\Videos'],
    summary: 'Get a specific video in a group',
    description: 'Check if a group has a video.',
    successDescription: 'The video was returned.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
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

export const putGroupsGroupIdVideosVideoId = os
  .route({
    method: 'PUT',
    path: '/groups/{group_id}/videos/{video_id}',
    tags: ['Groups\\Videos'],
    summary: 'Add a video to a group',
    successDescription: 'The video was added.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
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

export const deleteGroupsGroupIdVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/groups/{group_id}/videos/{video_id}',
    tags: ['Groups\\Videos'],
    summary: 'Remove a video from a group',
    successStatus: 204,
    successDescription: 'The video was deleted.',
  })
  .input(
    z.object({
      group_id: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1108] }),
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
