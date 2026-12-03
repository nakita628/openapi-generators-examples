import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourcePoliciesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const getresourcepoliciesRouter = t.router({
  postGetresourcepolicies: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArns: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
          }),
        principal: z.string().meta({ description: 'Specifies the principal.' }).exactOptional(),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
