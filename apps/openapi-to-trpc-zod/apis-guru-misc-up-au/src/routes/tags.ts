import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(z.object({ 'page[size]': z.int().exactOptional() }))
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
