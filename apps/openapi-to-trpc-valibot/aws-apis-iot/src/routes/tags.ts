import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  postTags: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
        tags: v.pipe(
          v.array(TagSchema),
          v.description('The new or modified tags for the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
