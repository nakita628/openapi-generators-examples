import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppRunnerResourceArnSchema, DescribeCustomDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeCustomDomainsRouter = t.router({
  postXAmzTargetAppRunnerDescribeCustomDomains: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceArn: z.intersection(
          AppRunnerResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
            }),
        ),
      }),
    )
    .output(DescribeCustomDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
