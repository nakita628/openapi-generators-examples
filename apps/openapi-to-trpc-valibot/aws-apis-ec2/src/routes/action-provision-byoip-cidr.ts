import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionByoipCidrRouter = t.router({
  getActionProvisionByoipCidr: t.procedure
    .input(
      v.object({
        Cidr: v.string(),
        CidrAuthorizationContext: v.optional(
          v.pipe(
            v.object({
              Message: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The plain-text authorization message for the prefix and account.'),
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
            v.description(
              'Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip">Configuring your BYOIP address range</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
            ),
          ),
        ),
        PubliclyAdvertisable: v.optional(v.boolean()),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        PoolTagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        MultiRegion: v.optional(v.boolean()),
        Action: v.literal('ProvisionByoipCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionByoipCidr: t.procedure
    .input(v.object({ Action: v.literal('ProvisionByoipCidr'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
