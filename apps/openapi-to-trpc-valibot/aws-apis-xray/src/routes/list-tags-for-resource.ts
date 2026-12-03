import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        ResourceARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
          v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
