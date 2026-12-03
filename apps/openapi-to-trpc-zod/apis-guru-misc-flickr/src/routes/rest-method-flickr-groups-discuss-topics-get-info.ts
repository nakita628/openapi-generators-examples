import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatSchema, TopicSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGroupsDiscussTopicsGetInfoRouter = t.router({
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: t.procedure
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        topic_id: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(z.object({ stat: StatSchema.exactOptional(), topic: TopicSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
