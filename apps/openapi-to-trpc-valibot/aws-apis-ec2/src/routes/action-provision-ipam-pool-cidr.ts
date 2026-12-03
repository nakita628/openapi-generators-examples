import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionIpamPoolCidrRouter = t.router({
  getActionProvisionIpamPoolCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Cidr: v.optional(v.string()),
        CidrAuthorizationContext: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Message: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The plain-text authorization message for the prefix and account.',
                    ),
                  ),
                ]),
                Signature: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The signed authorization message for the prefix and account.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP.',
            ),
          ),
        ),
        NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ProvisionIpamPoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionIpamPoolCidr: t.procedure
    .input(
      v.object({ Action: v.literal('ProvisionIpamPoolCidr'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
