import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  postFile: t.procedure
    .input(z.object({ include_outline: z.boolean().exactOptional() }))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileJson: t.procedure
    .input(
      z.object({
        include_outline: z.boolean().exactOptional(),
        content_length: z.int().exactOptional(),
        file: z.string().exactOptional(),
        file_name: z.string().exactOptional(),
        mimetype: z.string().exactOptional(),
      }),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
