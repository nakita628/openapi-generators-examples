import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsArnRouter = t.router({
  getTagsArn: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
