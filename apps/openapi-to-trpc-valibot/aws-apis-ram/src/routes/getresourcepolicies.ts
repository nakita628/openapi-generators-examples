import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourcepoliciesRouter = t.router({
  postGetresourcepolicies: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        resourceArns: v.pipe(
          v.array(StringSchema),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
          ),
        ),
        principal: v.optional(v.pipe(v.string(), v.description('Specifies the principal.'))),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
