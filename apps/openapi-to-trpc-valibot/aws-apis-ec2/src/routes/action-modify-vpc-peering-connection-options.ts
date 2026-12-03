import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcPeeringConnectionOptionsRouter = t.router({
  getActionModifyVpcPeeringConnectionOptions: t.procedure
    .input(
      v.object({
        AccepterPeeringConnectionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowDnsResolutionFromRemoteVpc: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                    ),
                  ),
                ]),
                AllowEgressFromLocalClassicLinkToRemoteVpc: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                    ),
                  ),
                ]),
                AllowEgressFromLocalVpcToRemoteClassicLink: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
            ),
          ),
        ),
        DryRun: v.optional(v.boolean()),
        RequesterPeeringConnectionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AllowDnsResolutionFromRemoteVpc: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If true, enables a local VPC to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.',
                    ),
                  ),
                ]),
                AllowEgressFromLocalClassicLinkToRemoteVpc: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If true, enables outbound communication from an EC2-Classic instance that's linked to a local VPC using ClassicLink to instances in a peer VPC.",
                    ),
                  ),
                ]),
                AllowEgressFromLocalVpcToRemoteClassicLink: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "If true, enables outbound communication from instances in a local VPC to an EC2-Classic instance that's linked to a peer VPC using ClassicLink.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>The VPC peering connection options.</p>',
            ),
          ),
        ),
        VpcPeeringConnectionId: v.string(),
        Action: v.literal('ModifyVpcPeeringConnectionOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcPeeringConnectionOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpcPeeringConnectionOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
