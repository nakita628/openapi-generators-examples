import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesOutputSchema } from '../components'

const t = initTRPC.create()

export const getResourcePoliciesResourceArnRouter = t.router({
  postGetResourcePoliciesResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetResourcePoliciesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
