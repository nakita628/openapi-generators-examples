import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StorySchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  postFile: t.procedure
    .input(v.partial(v.object({ include_outline: v.boolean() })))
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileJson: t.procedure
    .input(
      v.partial(
        v.object({
          include_outline: v.boolean(),
          content_length: v.pipe(v.number(), v.integer()),
          file: v.string(),
          file_name: v.string(),
          mimetype: v.string(),
        }),
      ),
    )
    .output(StorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
