import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionProvisionByoipCidrRouter = t.router({
  getActionProvisionByoipCidr: t.procedure
    .input(
      z.object({
        Cidr: z.string(),
        CidrAuthorizationContext: z
          .object({
            Message: z.intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The plain-text authorization message for the prefix and account.',
                }),
            ),
            Signature: z.intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description: 'The signed authorization message for the prefix and account.',
                }),
            ),
          })
          .meta({
            description:
              'Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-byoip.html#prepare-for-byoip">Configuring your BYOIP address range</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
          })
          .exactOptional(),
        PubliclyAdvertisable: z.boolean().exactOptional(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        PoolTagSpecification: z
          .array(z.intersection(TagSpecificationSchema, z.any()))
          .exactOptional(),
        MultiRegion: z.boolean().exactOptional(),
        Action: z.literal('ProvisionByoipCidr'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionProvisionByoipCidr: t.procedure
    .input(z.object({ Action: z.literal('ProvisionByoipCidr'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
