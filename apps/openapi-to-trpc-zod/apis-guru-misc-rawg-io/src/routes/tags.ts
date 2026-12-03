import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema, TagSingleSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(z.object({ page: z.int().exactOptional(), page_size: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(TagSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TagSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
