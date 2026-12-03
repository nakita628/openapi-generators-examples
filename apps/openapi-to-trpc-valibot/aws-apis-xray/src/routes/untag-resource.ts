import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      v.object({
        ResourceARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
          v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
          ),
        ),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
