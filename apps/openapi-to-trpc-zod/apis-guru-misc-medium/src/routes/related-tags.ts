import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const relatedTagsRouter = t.router({
  getRelatedTagsTag: t.procedure
    .input(z.object({ tag: z.string().meta({ examples: ['blockchain'] }) }))
    .output(
      z.object({
        given_tag: z
          .string()
          .meta({ examples: ['blockchain'] })
          .exactOptional(),
        related_tags: z.array(z.string().meta({ examples: ['cryptocurrency'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
