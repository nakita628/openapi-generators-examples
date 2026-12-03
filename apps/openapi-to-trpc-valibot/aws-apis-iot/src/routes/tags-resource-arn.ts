import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsResourceArnRouter = t.router({
  getTagsResourceArn: t.procedure
    .input(v.object({ resourceArn: v.string(), nextToken: v.optional(v.string()) }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
