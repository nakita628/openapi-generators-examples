import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeIdentityProviderConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeIdentityProviderConfigurationRouter = t.router({
  postDescribeIdentityProviderConfiguration: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
      }),
    )
    .output(DescribeIdentityProviderConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
