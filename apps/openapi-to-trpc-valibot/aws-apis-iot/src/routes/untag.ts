import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntag: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
        tagKeys: v.pipe(
          v.array(TagKeySchema),
          v.description('A list of the keys of the tags to be removed from the resource.'),
        ),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
