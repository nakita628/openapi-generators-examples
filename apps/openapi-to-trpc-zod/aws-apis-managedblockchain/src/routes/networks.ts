import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApprovalThresholdPolicySchema,
  ArnStringSchema,
  AvailabilityZoneStringSchema,
  CreateMemberOutputSchema,
  CreateNetworkOutputSchema,
  CreateNodeOutputSchema,
  CreateProposalOutputSchema,
  DeleteMemberOutputSchema,
  DeleteNodeOutputSchema,
  DescriptionStringSchema,
  GetMemberOutputSchema,
  GetNetworkOutputSchema,
  GetNodeOutputSchema,
  GetProposalOutputSchema,
  InputTagMapSchema,
  InstanceTypeStringSchema,
  InviteActionListSchema,
  ListMembersOutputSchema,
  ListNetworksOutputSchema,
  ListNodesOutputSchema,
  ListProposalVotesOutputSchema,
  ListProposalsOutputSchema,
  MemberFabricLogPublishingConfigurationSchema,
  MemberFrameworkConfigurationSchema,
  MemberLogPublishingConfigurationSchema,
  NetworkFabricConfigurationSchema,
  NetworkMemberNameStringSchema,
  NodeFabricLogPublishingConfigurationSchema,
  NodeLogPublishingConfigurationSchema,
  RemoveActionListSchema,
  StateDBTypeSchema,
  TagValueSchema,
  UpdateMemberOutputSchema,
  UpdateNodeOutputSchema,
  VoteOnProposalOutputSchema,
} from '../components'

const t = initTRPC.create()

export const networksRouter = t.router({
  getNetworksNetworkIdMembers: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        name: z.string().exactOptional(),
        status: z
          .enum([
            'CREATING',
            'AVAILABLE',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ])
          .exactOptional(),
        isOwned: z.boolean().exactOptional(),
        maxResults: z.int().min(1).max(20).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMembersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdMembers: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        InvitationId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              'The unique identifier of the invitation that is sent to the member to join the network.',
          }),
        MemberConfiguration: z
          .object({
            Name: z
              .intersection(
                NetworkMemberNameStringSchema,
                z.any().meta({ description: 'The name of the member.' }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                DescriptionStringSchema,
                z.any().meta({ description: 'An optional description of the member.' }),
              )
              .exactOptional(),
            FrameworkConfiguration: z
              .intersection(
                MemberFrameworkConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties of the blockchain framework relevant to the member.',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                MemberLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  }),
              )
              .exactOptional(),
            Tags: z
              .intersection(
                InputTagMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                ArnStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      }),
    )
    .output(CreateMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworks: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        framework: z.enum(['HYPERLEDGER_FABRIC', 'ETHEREUM']).exactOptional(),
        status: z
          .enum(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED'])
          .exactOptional(),
        maxResults: z.int().min(1).max(10).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListNetworksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworks: t.procedure
    .input(
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
          }),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the network.' }),
        Description: z
          .string()
          .max(128)
          .meta({ description: 'An optional description for the network.' })
          .exactOptional(),
        Framework: z
          .enum(['HYPERLEDGER_FABRIC', 'ETHEREUM'])
          .meta({ description: 'The blockchain framework that the network uses.' }),
        FrameworkVersion: z
          .string()
          .min(1)
          .max(8)
          .meta({ description: 'The version of the blockchain framework that the network uses.' }),
        FrameworkConfiguration: z
          .object({
            Fabric: z
              .intersection(
                NetworkFabricConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
          })
          .exactOptional(),
        VotingPolicy: z
          .object({
            ApprovalThresholdPolicy: z
              .intersection(
                ApprovalThresholdPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        MemberConfiguration: z
          .object({
            Name: z
              .intersection(
                NetworkMemberNameStringSchema,
                z.any().meta({ description: 'The name of the member.' }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                DescriptionStringSchema,
                z.any().meta({ description: 'An optional description of the member.' }),
              )
              .exactOptional(),
            FrameworkConfiguration: z
              .intersection(
                MemberFrameworkConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties of the blockchain framework relevant to the member.',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                MemberLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  }),
              )
              .exactOptional(),
            Tags: z
              .intersection(
                InputTagMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                ArnStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateNetworkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdNodes: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        memberId: z.string().min(1).max(32).exactOptional(),
        status: z
          .enum([
            'CREATING',
            'AVAILABLE',
            'UNHEALTHY',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'FAILED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ])
          .exactOptional(),
        maxResults: z.int().min(1).max(20).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListNodesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdNodes: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          })
          .exactOptional(),
        NodeConfiguration: z
          .object({
            InstanceType: z
              .intersection(
                InstanceTypeStringSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Managed Blockchain instance type for the node.',
                  }),
              )
              .exactOptional(),
            AvailabilityZone: z
              .intersection(
                AvailabilityZoneStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                NodeLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
                  }),
              )
              .exactOptional(),
            StateDB: z
              .intersection(
                StateDBTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration properties of a node.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposals: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProposalsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdProposals: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
          }),
        Actions: z
          .object({
            Invitations: z
              .intersection(
                InviteActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
                  }),
              )
              .exactOptional(),
            Removals: z
              .intersection(
                RemoveActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        Description: z
          .string()
          .max(128)
          .meta({
            description:
              'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateProposalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMembersMemberId: t.procedure
    .input(z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }))
    .output(GetMemberOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdMembersMemberId: t.procedure
    .input(z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }))
    .output(DeleteMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworksNetworkIdMembersMemberId: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        memberId: z.string().min(1).max(32),
        LogPublishingConfiguration: z
          .object({
            Fabric: z
              .intersection(
                MemberFabricLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        memberId: z.string().min(1).max(32).exactOptional(),
        nodeId: z.string().min(1).max(32),
      }),
    )
    .output(GetNodeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        memberId: z.string().min(1).max(32).exactOptional(),
        nodeId: z.string().min(1).max(32),
      }),
    )
    .output(DeleteNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        nodeId: z.string().min(1).max(32),
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          })
          .exactOptional(),
        LogPublishingConfiguration: z
          .object({
            Fabric: z
              .intersection(
                NodeFabricLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkId: t.procedure
    .input(z.object({ networkId: z.string().min(1).max(32) }))
    .output(GetNetworkOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposalsProposalId: t.procedure
    .input(
      z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
    )
    .output(GetProposalOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposalsProposalIdVotes: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        proposalId: z.string().min(1).max(32),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListProposalVotesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdProposalsProposalIdVotes: t.procedure
    .input(
      z.object({
        networkId: z.string().min(1).max(32),
        proposalId: z.string().min(1).max(32),
        VoterMemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The unique identifier of the member casting the vote. ' }),
        Vote: z.enum(['YES', 'NO']).meta({ description: ' The value of the vote. ' }),
      }),
    )
    .output(VoteOnProposalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
