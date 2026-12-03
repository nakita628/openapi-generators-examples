import { os } from '@orpc/server'
import * as z from 'zod'
import { TopicSchema } from '../components'

export const getRestMethodFlickrGroupsDiscussTopicsGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.topics.getList',
    tags: ['Public'],
    description: 'Get a list of discussion topics in a group.',
  })
  .input(
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      iconfarm: z.number().exactOptional(),
      iconserver: z.number().exactOptional(),
      ispoolmoderated: z.boolean().exactOptional(),
      lang: z.string().exactOptional(),
      members: z.number().exactOptional(),
      name: z.string().exactOptional(),
      page: z.number().exactOptional(),
      pages: z.number().exactOptional(),
      per_page: z.number().exactOptional(),
      privacy: z.number().exactOptional(),
      topics: z.array(TopicSchema).exactOptional(),
      total: z.number().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
