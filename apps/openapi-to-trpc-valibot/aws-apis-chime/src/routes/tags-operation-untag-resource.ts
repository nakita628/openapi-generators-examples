import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const tagsOperationUntagResourceRouter = t.router({
  postTagsOperationUntagResource: t.procedure
    .input(
      v.object({
        operation: v.literal('untag-resource'),
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The resource ARN.'),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag keys.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
