import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

export const getActionModifyVpcPeeringConnectionOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcPeeringConnectionOptions',
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Modifies the VPC peering connection options on one side of a VPC peering connection. You can do the following:</p> <ul> <li> <p>Enable/disable communication over the peering connection between an EC2-Classic instance that\'s linked to your VPC (using ClassicLink) and instances in the peer VPC.</p> </li> <li> <p>Enable/disable communication over the peering connection between instances in your VPC and an EC2-Classic instance that\'s linked to the peer VPC.</p> </li> <li> <p>Enable/disable the ability to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.</p> </li> </ul> <p>If the peered VPCs are in the same Amazon Web Services account, you can enable DNS resolution for queries from the local VPC. This ensures that queries from the local VPC resolve to private IP addresses in the peer VPC. This option is not available if the peered VPCs are in different Amazon Web Services accounts or different Regions. For peered VPCs in different Amazon Web Services accounts, each Amazon Web Services account owner must initiate a separate request to modify the peering connection options. For inter-region peering connections, you must use the Region for the requester VPC to modify the requester VPC peering options and the Region for the accepter VPC to modify the accepter VPC peering options. To verify which VPCs are the accepter and the requester for a VPC peering connection, use the <a>DescribeVpcPeeringConnections</a> command.</p>',
    successDescription: 'Success',
  })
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
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcPeeringConnectionOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcPeeringConnectionOptions',
    description:
      '<note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </note> <p>Modifies the VPC peering connection options on one side of a VPC peering connection. You can do the following:</p> <ul> <li> <p>Enable/disable communication over the peering connection between an EC2-Classic instance that\'s linked to your VPC (using ClassicLink) and instances in the peer VPC.</p> </li> <li> <p>Enable/disable communication over the peering connection between instances in your VPC and an EC2-Classic instance that\'s linked to the peer VPC.</p> </li> <li> <p>Enable/disable the ability to resolve public DNS hostnames to private IP addresses when queried from instances in the peer VPC.</p> </li> </ul> <p>If the peered VPCs are in the same Amazon Web Services account, you can enable DNS resolution for queries from the local VPC. This ensures that queries from the local VPC resolve to private IP addresses in the peer VPC. This option is not available if the peered VPCs are in different Amazon Web Services accounts or different Regions. For peered VPCs in different Amazon Web Services accounts, each Amazon Web Services account owner must initiate a separate request to modify the peering connection options. For inter-region peering connections, you must use the Region for the requester VPC to modify the requester VPC peering options and the Region for the accepter VPC to modify the accepter VPC peering options. To verify which VPCs are the accepter and the requester for a VPC peering connection, use the <a>DescribeVpcPeeringConnections</a> command.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyVpcPeeringConnectionOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
