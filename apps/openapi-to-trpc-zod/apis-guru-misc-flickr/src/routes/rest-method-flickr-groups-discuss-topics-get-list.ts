import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetListRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetList: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        page: z.number().exactOptional(),
        per_page: z.number().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
