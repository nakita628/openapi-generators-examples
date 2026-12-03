import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        name: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'CREATING',
            'AVAILABLE',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ]),
        ),
        isOwned: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMembersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdMembers: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          ),
        ),
        InvitationId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            'The unique identifier of the invitation that is sent to the member to join the network.',
          ),
        ),
        MemberConfiguration: v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                NetworkMemberNameStringSchema,
                v.pipe(v.any(), v.description('The name of the member.')),
              ]),
              Description: v.intersect([
                DescriptionStringSchema,
                v.pipe(v.any(), v.description('An optional description of the member.')),
              ]),
              FrameworkConfiguration: v.intersect([
                MemberFrameworkConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration properties of the blockchain framework relevant to the member.',
                  ),
                ),
              ]),
              LogPublishingConfiguration: v.intersect([
                MemberLogPublishingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  ),
                ),
              ]),
              Tags: v.intersect([
                InputTagMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  ),
                ),
              ]),
              KmsKeyArn: v.intersect([
                ArnStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
      }),
    )
    .output(CreateMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.string(),
          framework: v.picklist(['HYPERLEDGER_FABRIC', 'ETHEREUM']),
          status: v.picklist(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED']),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          nextToken: v.pipe(v.string(), v.maxCodePoints(128)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListNetworksOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworks: t.procedure
    .input(
      v.object({
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the network.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('An optional description for the network.'),
          ),
        ),
        Framework: v.pipe(
          v.picklist(['HYPERLEDGER_FABRIC', 'ETHEREUM']),
          v.description('The blockchain framework that the network uses.'),
        ),
        FrameworkVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(8)),
          v.description('The version of the blockchain framework that the network uses.'),
        ),
        FrameworkConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Fabric: v.intersect([
                  NetworkFabricConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
            ),
          ),
        ),
        VotingPolicy: v.pipe(
          v.partial(
            v.object({
              ApprovalThresholdPolicy: v.intersect([
                ApprovalThresholdPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
        MemberConfiguration: v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                NetworkMemberNameStringSchema,
                v.pipe(v.any(), v.description('The name of the member.')),
              ]),
              Description: v.intersect([
                DescriptionStringSchema,
                v.pipe(v.any(), v.description('An optional description of the member.')),
              ]),
              FrameworkConfiguration: v.intersect([
                MemberFrameworkConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration properties of the blockchain framework relevant to the member.',
                  ),
                ),
              ]),
              LogPublishingConfiguration: v.intersect([
                MemberLogPublishingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  ),
                ),
              ]),
              Tags: v.intersect([
                InputTagMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  ),
                ),
              ]),
              KmsKeyArn: v.intersect([
                ArnStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateNetworkOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdNodes: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        status: v.optional(
          v.picklist([
            'CREATING',
            'AVAILABLE',
            'UNHEALTHY',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'FAILED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ]),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListNodesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdNodes: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          ),
        ),
        MemberId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ),
        NodeConfiguration: v.pipe(
          v.partial(
            v.object({
              InstanceType: v.intersect([
                InstanceTypeStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Managed Blockchain instance type for the node.'),
                ),
              ]),
              AvailabilityZone: v.intersect([
                AvailabilityZoneStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
                  ),
                ),
              ]),
              LogPublishingConfiguration: v.intersect([
                NodeLogPublishingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
                  ),
                ),
              ]),
              StateDB: v.intersect([
                StateDBTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration properties of a node.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposals: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListProposalsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdProposals: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        ClientRequestToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          ),
        ),
        MemberId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
          ),
        ),
        Actions: v.pipe(
          v.partial(
            v.object({
              Invitations: v.intersect([
                InviteActionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
                  ),
                ),
              ]),
              Removals: v.intersect([
                RemoveActionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateProposalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdMembersMemberId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      }),
    )
    .output(GetMemberOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdMembersMemberId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      }),
    )
    .output(DeleteMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworksNetworkIdMembersMemberId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        LogPublishingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Fabric: v.intersect([
                  MemberFabricLogPublishingConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateMemberOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        nodeId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      }),
    )
    .output(GetNodeOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        memberId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        nodeId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      }),
    )
    .output(DeleteNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworksNetworkIdNodesNodeId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        nodeId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        MemberId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
            v.description(
              '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
            ),
          ),
        ),
        LogPublishingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Fabric: v.intersect([
                  NodeFabricLogPublishingConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateNodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkId: t.procedure
    .input(v.object({ networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)) }))
    .output(GetNetworkOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposalsProposalId: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        proposalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      }),
    )
    .output(GetProposalOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworksNetworkIdProposalsProposalIdVotes: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        proposalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListProposalVotesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworksNetworkIdProposalsProposalIdVotes: t.procedure
    .input(
      v.object({
        networkId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        proposalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        VoterMemberId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The unique identifier of the member casting the vote. '),
        ),
        Vote: v.pipe(v.picklist(['YES', 'NO']), v.description(' The value of the vote. ')),
      }),
    )
    .output(VoteOnProposalOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
