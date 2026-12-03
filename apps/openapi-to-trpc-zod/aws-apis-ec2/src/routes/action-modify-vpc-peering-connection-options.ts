import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcPeeringConnectionOptionsRouter = t.router({
  getActionModifyVpcPeeringConnectionOptions: t.procedure
    .input(
      z.object({
        AccepterPeeringConnectionOptions: z
          .object({
            AllowDnsResolutionFromRemoteVpc: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalClassicLinkToRemoteVpc: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalVpcToRemoteClassicLink: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
          })
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        RequesterPeeringConnectionOptions: z
          .object({
            AllowDnsResolutionFromRemoteVpc: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalClassicLinkToRemoteVpc: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                  }),
              )
              .exactOptional(),
            AllowEgressFromLocalVpcToRemoteClassicLink: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
          })
          .exactOptional(),
        VpcPeeringConnectionId: z.string(),
        Action: z.literal('ModifyVpcPeeringConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcPeeringConnectionOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpcPeeringConnectionOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
