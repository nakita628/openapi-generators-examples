import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tagsJsonRouter = t.router({
  getTagsJson: t.procedure
    .output(
      z.object({
        extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
        tags: z
          .array(
            z.object({
              count: z.int().exactOptional(),
              id: z.string().exactOptional(),
              pm_count: z.int().exactOptional(),
              target_tag: z.string().nullable().exactOptional(),
              text: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
