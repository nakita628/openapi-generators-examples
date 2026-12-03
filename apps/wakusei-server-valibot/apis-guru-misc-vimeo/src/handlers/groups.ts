import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups\\Essentials'],
    summary: 'Get all groups',
    successDescription: 'The groups were returned.',
  })
  .input(
    v.object({
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      filter: v.optional(v.literal('featured')),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'relevant', 'videos'])),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      filter: v.optional(v.literal('moderators')),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(v.picklist(['alphabetical', 'date'])),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
      direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] }))),
      filter: v.optional(v.literal('embeddable')),
      filter_embeddable: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: ['true'] }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
      sort: v.optional(
        v.picklist(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
      ),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
      video_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [258684937] }),
      ),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
      video_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [258684937] }),
      ),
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
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [1108] }),
      ),
      video_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [258684937] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
