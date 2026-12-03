import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppRunnerResourceArnSchema, DescribeCustomDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeCustomDomainsRouter = t.router({
  postXAmzTargetAppRunnerDescribeCustomDomains: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceArn: v.intersect([
          AppRunnerResourceArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeCustomDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
