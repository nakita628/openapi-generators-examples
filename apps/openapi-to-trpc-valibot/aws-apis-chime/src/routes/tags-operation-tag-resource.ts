import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const tagsOperationTagResourceRouter = t.router({
  postTagsOperationTagResource: t.procedure
    .input(
      v.object({
        operation: v.literal('tag-resource'),
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The resource ARN.'),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
