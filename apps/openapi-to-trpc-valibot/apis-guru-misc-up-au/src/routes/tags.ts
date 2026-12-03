import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(v.partial(v.object({ 'page[size]': v.pipe(v.number(), v.integer()) })))
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
