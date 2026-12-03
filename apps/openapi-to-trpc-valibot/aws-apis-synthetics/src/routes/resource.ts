import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAssociatedGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceResourceArnGroups: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAssociatedGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
