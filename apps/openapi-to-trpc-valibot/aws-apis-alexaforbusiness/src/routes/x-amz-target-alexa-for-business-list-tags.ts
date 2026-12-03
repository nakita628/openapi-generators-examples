import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListTagsRouter = t.router({
  postXAmzTargetAlexaForBusinessListTags: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the specified resource for which to list tags.'),
          ),
        ]),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
