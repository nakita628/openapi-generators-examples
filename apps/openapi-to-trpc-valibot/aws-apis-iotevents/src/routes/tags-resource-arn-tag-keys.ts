import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsResourceArnTagKeysRouter = t.router({
  deleteTagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        tagKeys: v.array(TagKeySchema),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
