import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      z.object({
        tags: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              text: z.string().exactOptional(),
              name: z.string().exactOptional(),
              count: z.int().exactOptional(),
              pm_count: z.int().exactOptional(),
              target_tag: z.string().nullable().exactOptional(),
            }),
          )
          .exactOptional(),
        extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
