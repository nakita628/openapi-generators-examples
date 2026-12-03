import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getNetworksNetworkIdMembers = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/members',
    description:
      '<p>Returns a list of the members in a network and properties of their configurations.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'name?': type('string'),
      'status?': type(
        "'CREATING' | 'AVAILABLE' | 'CREATE_FAILED' | 'UPDATING' | 'DELETING' | 'DELETED' | 'INACCESSIBLE_ENCRYPTION_KEY'",
      ),
      'isOwned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListMembersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdMembers = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/members',
    description:
      '<p>Creates a member within a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ClientRequestToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      InvitationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The unique identifier of the invitation that is sent to the member to join the network.',
        ),
      MemberConfiguration: type({
        'Name?': type(NetworkMemberNameStringSchema).and(
          type('unknown').describe('The name of the member.'),
        ),
        'Description?': type(DescriptionStringSchema).and(
          type('unknown').describe('An optional description of the member.'),
        ),
        'FrameworkConfiguration?': type(MemberFrameworkConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties of the blockchain framework relevant to the member.',
          ),
        ),
        'LogPublishingConfiguration?': type(MemberLogPublishingConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
          ),
        ),
        'Tags?': type(InputTagMapSchema).and(
          type('unknown').describe(
            '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
        'KmsKeyArn?': type(ArnStringSchema).and(
          type('unknown').describe(
            '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
      ),
    }),
  )
  .output(CreateMemberOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworks = os
  .route({
    method: 'GET',
    path: '/networks',
    description:
      '<p>Returns information about the networks in which the current Amazon Web Services account participates.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'name?': type('string'),
      'framework?': type("'HYPERLEDGER_FABRIC' | 'ETHEREUM'"),
      'status?': type("'CREATING' | 'AVAILABLE' | 'CREATE_FAILED' | 'DELETING' | 'DELETED'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListNetworksOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworks = os
  .route({
    method: 'POST',
    path: '/networks',
    description:
      '<p>Creates a new blockchain network using Amazon Managed Blockchain.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientRequestToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
        ),
      Name: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the network.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('An optional description for the network.'),
      Framework: type("'HYPERLEDGER_FABRIC' | 'ETHEREUM'").describe(
        'The blockchain framework that the network uses.',
      ),
      FrameworkVersion: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
        .describe('The version of the blockchain framework that the network uses.'),
      'FrameworkConfiguration?': type({
        'Fabric?': type(NetworkFabricConfigurationSchema).and(
          type('unknown').describe(
            ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
          ),
        ),
      }).describe(
        ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
      ),
      VotingPolicy: type({
        'ApprovalThresholdPolicy?': type(ApprovalThresholdPolicySchema).and(
          type('unknown').describe(
            'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
          ),
        ),
      }).describe(
        '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
      ),
      MemberConfiguration: type({
        'Name?': type(NetworkMemberNameStringSchema).and(
          type('unknown').describe('The name of the member.'),
        ),
        'Description?': type(DescriptionStringSchema).and(
          type('unknown').describe('An optional description of the member.'),
        ),
        'FrameworkConfiguration?': type(MemberFrameworkConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties of the blockchain framework relevant to the member.',
          ),
        ),
        'LogPublishingConfiguration?': type(MemberLogPublishingConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
          ),
        ),
        'Tags?': type(InputTagMapSchema).and(
          type('unknown').describe(
            '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          ),
        ),
        'KmsKeyArn?': type(ArnStringSchema).and(
          type('unknown').describe(
            '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
          ),
        ),
      }).describe(
        '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      ),
    }),
  )
  .output(CreateNetworkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdNodes = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/nodes',
    description:
      '<p>Returns information about the nodes within a network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'memberId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'status?': type(
        "'CREATING' | 'AVAILABLE' | 'UNHEALTHY' | 'CREATE_FAILED' | 'UPDATING' | 'DELETING' | 'DELETED' | 'FAILED' | 'INACCESSIBLE_ENCRYPTION_KEY'",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListNodesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdNodes = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/nodes',
    description:
      '<p>Creates a node on the specified blockchain network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ClientRequestToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      'MemberId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        ),
      NodeConfiguration: type({
        'InstanceType?': type(InstanceTypeStringSchema).and(
          type('unknown').describe('The Amazon Managed Blockchain instance type for the node.'),
        ),
        'AvailabilityZone?': type(AvailabilityZoneStringSchema).and(
          type('unknown').describe(
            'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
          ),
        ),
        'LogPublishingConfiguration?': type(NodeLogPublishingConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
          ),
        ),
        'StateDB?': type(StateDBTypeSchema).and(
          type('unknown').describe(
            '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
          ),
        ),
      }).describe('Configuration properties of a node.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      ),
    }),
  )
  .output(CreateNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdProposals = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/proposals',
    description:
      '<p>Returns a list of proposals for the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListProposalsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdProposals = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/proposals',
    description:
      '<p>Creates a proposal for a change to the network that other members of the network can vote on, for example, a proposal to add a new member to the network. Any member can create a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      ClientRequestToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        ),
      MemberId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
        ),
      Actions: type({
        'Invitations?': type(InviteActionListSchema).and(
          type('unknown').describe(
            ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
          ),
        ),
        'Removals?': type(RemoveActionListSchema).and(
          type('unknown').describe(
            ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
          ),
        ),
      }).describe(
        '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
      ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
      ),
    }),
  )
  .output(CreateProposalOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/members/{memberId}',
    description:
      '<p>Returns detailed information about a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      memberId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(GetMemberOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/members/{memberId}',
    description:
      '<p>Deletes a member. Deleting a member removes the member and all associated resources from the network. <code>DeleteMember</code> can only be called for a specified <code>MemberId</code> if the principal performing the action is associated with the Amazon Web Services account that owns the member. In all other cases, the <code>DeleteMember</code> action is carried out as the result of an approved proposal to remove a member. If <code>MemberId</code> is the last member in a network specified by the last Amazon Web Services account, the network is deleted also.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      memberId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(DeleteMemberOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworksNetworkIdMembersMemberId = os
  .route({
    method: 'PATCH',
    path: '/networks/{networkId}/members/{memberId}',
    description:
      '<p>Updates a member configuration with new parameters.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      memberId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'LogPublishingConfiguration?': type({
        'Fabric?': type(MemberFabricLogPublishingConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
          ),
        ),
      }).describe(
        'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
      ),
    }),
  )
  .output(UpdateMemberOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdNodesNodeId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/nodes/{nodeId}',
    description:
      '<p>Returns detailed information about a node.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      nodeId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'memberId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(GetNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworksNetworkIdNodesNodeId = os
  .route({
    method: 'DELETE',
    path: '/networks/{networkId}/nodes/{nodeId}',
    description:
      '<p>Deletes a node that your Amazon Web Services account owns. All data on the node is lost and cannot be recovered.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      nodeId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'memberId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(DeleteNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworksNetworkIdNodesNodeId = os
  .route({
    method: 'PATCH',
    path: '/networks/{networkId}/nodes/{nodeId}',
    description:
      '<p>Updates a node configuration with new parameters.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      nodeId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'MemberId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
        ),
      'LogPublishingConfiguration?': type({
        'Fabric?': type(NodeFabricLogPublishingConfigurationSchema).and(
          type('unknown').describe(
            'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
          ),
        ),
      }).describe(
        'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
      ),
    }),
  )
  .output(UpdateNodeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}',
    description:
      '<p>Returns detailed information about a network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(GetNetworkOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdProposalsProposalId = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/proposals/{proposalId}',
    description:
      '<p>Returns detailed information about a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      proposalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(GetProposalOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworksNetworkIdProposalsProposalIdVotes = os
  .route({
    method: 'GET',
    path: '/networks/{networkId}/proposals/{proposalId}/votes',
    description:
      '<p>Returns the list of votes for a specified proposal, including the value of each vote and the unique identifier of the member that cast the vote.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      proposalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListProposalVotesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworksNetworkIdProposalsProposalIdVotes = os
  .route({
    method: 'POST',
    path: '/networks/{networkId}/proposals/{proposalId}/votes',
    description:
      '<p>Casts a vote for a specified <code>ProposalId</code> on behalf of a member. The member to vote as, specified by <code>VoterMemberId</code>, must be in the same Amazon Web Services account as the principal that calls the action.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      networkId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      proposalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      VoterMemberId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The unique identifier of the member casting the vote. '),
      Vote: type("'YES' | 'NO'").describe(' The value of the vote. '),
    }),
  )
  .output(VoteOnProposalOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
