import * as v from 'valibot'

export const DirectConnectGatewayIdSchema = v.string()

export type DirectConnectGatewayIdSchema = v.InferOutput<typeof DirectConnectGatewayIdSchema>

export const OwnerAccountSchema = v.string()

export type OwnerAccountSchema = v.InferOutput<typeof OwnerAccountSchema>

export const DirectConnectGatewayAssociationStateSchema = v.picklist([
  'associating',
  'associated',
  'disassociating',
  'disassociated',
  'updating',
])

export type DirectConnectGatewayAssociationStateSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationStateSchema
>

export const StateChangeErrorSchema = v.string()

export type StateChangeErrorSchema = v.InferOutput<typeof StateChangeErrorSchema>

export const GatewayIdentifierSchema = v.string()

export type GatewayIdentifierSchema = v.InferOutput<typeof GatewayIdentifierSchema>

export const GatewayTypeSchema = v.picklist(['virtualPrivateGateway', 'transitGateway'])

export type GatewayTypeSchema = v.InferOutput<typeof GatewayTypeSchema>

export const RegionSchema = v.string()

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const AssociatedGatewaySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        GatewayIdentifierSchema,
        v.pipe(v.any(), v.description('The ID of the associated gateway.')),
      ]),
      type: v.intersect([
        GatewayTypeSchema,
        v.pipe(v.any(), v.description('The type of associated gateway.')),
      ]),
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the associated virtual private gateway or transit gateway.',
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(v.any(), v.description('The Region where the associated gateway is located.')),
      ]),
    }),
  ),
  v.description('Information about the associated gateway.'),
)

export type AssociatedGatewaySchema = v.InferOutput<typeof AssociatedGatewaySchema>

export const DirectConnectGatewayAssociationIdSchema = v.string()

export type DirectConnectGatewayAssociationIdSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationIdSchema
>

export const CIDRSchema = v.string()

export type CIDRSchema = v.InferOutput<typeof CIDRSchema>

export const RouteFilterPrefixSchema = v.pipe(
  v.partial(
    v.object({
      cidr: v.intersect([
        CIDRSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CIDR block for the advertised route. Separate multiple routes using commas. An IPv6 CIDR must use /64 or shorter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  ),
)

export type RouteFilterPrefixSchema = v.InferOutput<typeof RouteFilterPrefixSchema>

export const RouteFilterPrefixListSchema = v.array(RouteFilterPrefixSchema)

export type RouteFilterPrefixListSchema = v.InferOutput<typeof RouteFilterPrefixListSchema>

export const VirtualGatewayIdSchema = v.string()

export type VirtualGatewayIdSchema = v.InferOutput<typeof VirtualGatewayIdSchema>

export const VirtualGatewayRegionSchema = v.pipe(v.string(), v.metadata({ deprecated: true }))

export type VirtualGatewayRegionSchema = v.InferOutput<typeof VirtualGatewayRegionSchema>

export const DirectConnectGatewayAssociationSchema = v.pipe(
  v.partial(
    v.object({
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      directConnectGatewayOwnerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the associated gateway.',
          ),
        ),
      ]),
      associationState: v.intersect([
        DirectConnectGatewayAssociationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the association. The following are the possible values:</p> <ul> <li> <p> <code>associating</code>: The initial state after calling <a>CreateDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>associated</code>: The Direct Connect gateway and virtual private gateway or transit gateway are successfully associated and ready to pass traffic.</p> </li> <li> <p> <code>disassociating</code>: The initial state after calling <a>DeleteDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>disassociated</code>: The virtual private gateway or transit gateway is disassociated from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual private gateway or transit gateway is stopped.</p> </li> <li> <p> <code>updating</code>: The CIDR blocks for the virtual private gateway or transit gateway are currently being updated. This could be new CIDR blocks added or current CIDR blocks removed.</p> </li> </ul>',
          ),
        ),
      ]),
      stateChangeError: v.intersect([
        StateChangeErrorSchema,
        v.pipe(
          v.any(),
          v.description('The error message if the state of an object failed to advance.'),
        ),
      ]),
      associatedGateway: v.intersect([
        AssociatedGatewaySchema,
        v.pipe(v.any(), v.description('Information about the associated gateway.')),
      ]),
      associationId: v.intersect([
        DirectConnectGatewayAssociationIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway association.')),
      ]),
      allowedPrefixesToDirectConnectGateway: v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
        ),
      ]),
      virtualGatewayId: v.intersect([
        VirtualGatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          ),
        ),
      ]),
      virtualGatewayRegion: v.intersect([
        VirtualGatewayRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region where the virtual private gateway is located.',
          ),
        ),
      ]),
      virtualGatewayOwnerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the virtual private gateway.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  ),
)

export type DirectConnectGatewayAssociationSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationSchema
>

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = v.partial(
  v.object({ directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema }),
)

export type AcceptDirectConnectGatewayAssociationProposalResultSchema = v.InferOutput<
  typeof AcceptDirectConnectGatewayAssociationProposalResultSchema
>

export const DirectConnectGatewayAssociationProposalIdSchema = v.string()

export type DirectConnectGatewayAssociationProposalIdSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationProposalIdSchema
>

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = v.object({
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
  ]),
  proposalId: v.intersect([
    DirectConnectGatewayAssociationProposalIdSchema,
    v.pipe(v.any(), v.description('The ID of the request proposal.')),
  ]),
  associatedGatewayOwnerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account that owns the virtual private gateway or transit gateway.',
      ),
    ),
  ]),
  overrideAllowedPrefixesToDirectConnectGateway: v.optional(
    v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Overrides the Amazon VPC prefixes advertised to the Direct Connect gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type AcceptDirectConnectGatewayAssociationProposalRequestSchema = v.InferOutput<
  typeof AcceptDirectConnectGatewayAssociationProposalRequestSchema
>

export const DirectConnectServerExceptionSchema = v.any()

export type DirectConnectServerExceptionSchema = v.InferOutput<
  typeof DirectConnectServerExceptionSchema
>

export const DirectConnectClientExceptionSchema = v.any()

export type DirectConnectClientExceptionSchema = v.InferOutput<
  typeof DirectConnectClientExceptionSchema
>

export const ConnectionIdSchema = v.string()

export type ConnectionIdSchema = v.InferOutput<typeof ConnectionIdSchema>

export const ConnectionNameSchema = v.string()

export type ConnectionNameSchema = v.InferOutput<typeof ConnectionNameSchema>

export const ConnectionStateSchema = v.picklist([
  'ordering',
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'rejected',
  'unknown',
])

export type ConnectionStateSchema = v.InferOutput<typeof ConnectionStateSchema>

export const LocationCodeSchema = v.string()

export type LocationCodeSchema = v.InferOutput<typeof LocationCodeSchema>

export const BandwidthSchema = v.string()

export type BandwidthSchema = v.InferOutput<typeof BandwidthSchema>

export const VLANSchema = v.pipe(v.number(), v.integer())

export type VLANSchema = v.InferOutput<typeof VLANSchema>

export const PartnerNameSchema = v.string()

export type PartnerNameSchema = v.InferOutput<typeof PartnerNameSchema>

export const LoaIssueTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LoaIssueTimeSchema = v.InferOutput<typeof LoaIssueTimeSchema>

export const LagIdSchema = v.string()

export type LagIdSchema = v.InferOutput<typeof LagIdSchema>

export const AwsDeviceSchema = v.pipe(v.string(), v.metadata({ deprecated: true }))

export type AwsDeviceSchema = v.InferOutput<typeof AwsDeviceSchema>

export const JumboFrameCapableSchema = v.boolean()

export type JumboFrameCapableSchema = v.InferOutput<typeof JumboFrameCapableSchema>

export const AwsDeviceV2Schema = v.string()

export type AwsDeviceV2Schema = v.InferOutput<typeof AwsDeviceV2Schema>

export const AwsLogicalDeviceIdSchema = v.string()

export type AwsLogicalDeviceIdSchema = v.InferOutput<typeof AwsLogicalDeviceIdSchema>

export const HasLogicalRedundancySchema = v.picklist(['unknown', 'yes', 'no'])

export type HasLogicalRedundancySchema = v.InferOutput<typeof HasLogicalRedundancySchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key.'))]),
    value: v.optional(v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value.'))])),
  }),
  v.description('Information about a tag.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const ProviderNameSchema = v.string()

export type ProviderNameSchema = v.InferOutput<typeof ProviderNameSchema>

export const MacSecCapableSchema = v.boolean()

export type MacSecCapableSchema = v.InferOutput<typeof MacSecCapableSchema>

export const PortEncryptionStatusSchema = v.string()

export type PortEncryptionStatusSchema = v.InferOutput<typeof PortEncryptionStatusSchema>

export const EncryptionModeSchema = v.string()

export type EncryptionModeSchema = v.InferOutput<typeof EncryptionModeSchema>

export const SecretARNSchema = v.string()

export type SecretARNSchema = v.InferOutput<typeof SecretARNSchema>

export const CknSchema = v.string()

export type CknSchema = v.InferOutput<typeof CknSchema>

export const StateSchema = v.string()

export type StateSchema = v.InferOutput<typeof StateSchema>

export const StartOnDateSchema = v.string()

export type StartOnDateSchema = v.InferOutput<typeof StartOnDateSchema>

export const MacSecKeySchema = v.pipe(
  v.partial(
    v.object({
      secretARN: v.intersect([
        SecretARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.'),
        ),
      ]),
      ckn: v.intersect([
        CknSchema,
        v.pipe(
          v.any(),
          v.description('The Connection Key Name (CKN) for the MAC Security secret key.'),
        ),
      ]),
      state: v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the MAC Security (MACsec) secret key.</p> <p>The possible values are:</p> <ul> <li> <p> <code>associating</code>: The MAC Security (MACsec) secret key is being validated and not yet associated with the connection or LAG.</p> </li> <li> <p> <code>associated</code>: The MAC Security (MACsec) secret key is validated and associated with the connection or LAG.</p> </li> <li> <p> <code>disassociating</code>: The MAC Security (MACsec) secret key is being disassociated from the connection or LAG</p> </li> <li> <p> <code>disassociated</code>: The MAC Security (MACsec) secret key is no longer associated with the connection or LAG.</p> </li> </ul>',
          ),
        ),
      ]),
      startOn: v.intersect([
        StartOnDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date that the MAC Security (MACsec) secret key takes effect. The value is displayed in UTC format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the MAC Security (MACsec) secret key.'),
)

export type MacSecKeySchema = v.InferOutput<typeof MacSecKeySchema>

export const MacSecKeyListSchema = v.array(MacSecKeySchema)

export type MacSecKeyListSchema = v.InferOutput<typeof MacSecKeyListSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the connection.'),
        ),
      ]),
      connectionId: v.intersect([
        ConnectionIdSchema,
        v.pipe(v.any(), v.description('The ID of the connection.')),
      ]),
      connectionName: v.intersect([
        ConnectionNameSchema,
        v.pipe(v.any(), v.description('The name of the connection.')),
      ]),
      connectionState: v.intersect([
        ConnectionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the connection is located.'),
        ),
      ]),
      location: v.intersect([
        LocationCodeSchema,
        v.pipe(v.any(), v.description('The location of the connection.')),
      ]),
      bandwidth: v.intersect([
        BandwidthSchema,
        v.pipe(v.any(), v.description('The bandwidth of the connection.')),
      ]),
      vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
      partnerName: v.intersect([
        PartnerNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Direct Connect service provider associated with the connection.',
          ),
        ),
      ]),
      loaIssueTime: v.intersect([
        LoaIssueTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          ),
        ),
      ]),
      lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
      awsDevice: v.intersect([
        AwsDeviceSchema,
        v.pipe(
          v.any(),
          v.description('The Direct Connect endpoint on which the physical connection terminates.'),
        ),
      ]),
      jumboFrameCapable: v.intersect([
        JumboFrameCapableSchema,
        v.pipe(v.any(), v.description('Indicates whether jumbo frames (9001 MTU) are supported.')),
      ]),
      awsDeviceV2: v.intersect([
        AwsDeviceV2Schema,
        v.pipe(
          v.any(),
          v.description('The Direct Connect endpoint that terminates the physical connection.'),
        ),
      ]),
      awsLogicalDeviceId: v.intersect([
        AwsLogicalDeviceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          ),
        ),
      ]),
      hasLogicalRedundancy: v.intersect([
        HasLogicalRedundancySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the connection supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the connection.')),
      ]),
      providerName: v.intersect([
        ProviderNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service provider associated with the connection.'),
        ),
      ]),
      macSecCapable: v.intersect([
        MacSecCapableSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the connection supports MAC Security (MACsec).'),
        ),
      ]),
      portEncryptionStatus: v.intersect([
        PortEncryptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The MAC Security (MACsec) port link status of the connection.</p> <p>The valid values are <code>Encryption Up</code>, which means that there is an active Connection Key Name, or <code>Encryption Down</code>.</p>',
          ),
        ),
      ]),
      encryptionMode: v.intersect([
        EncryptionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The MAC Security (MACsec) connection encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          ),
        ),
      ]),
      macSecKeys: v.intersect([
        MacSecKeyListSchema,
        v.pipe(
          v.any(),
          v.description('The MAC Security (MACsec) security keys associated with the connection.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an Direct Connect connection.'),
)

export type ConnectionSchema = v.InferOutput<typeof ConnectionSchema>

export const InterconnectIdSchema = v.string()

export type InterconnectIdSchema = v.InferOutput<typeof InterconnectIdSchema>

export const AllocateConnectionOnInterconnectRequestSchema = v.object({
  bandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(
      v.any(),
      v.description(
        'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection.',
      ),
    ),
  ]),
  connectionName: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the provisioned connection.')),
  ]),
  ownerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account of the customer for whom the connection will be provisioned.',
      ),
    ),
  ]),
  interconnectId: v.intersect([
    InterconnectIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the interconnect on which the connection will be provisioned.'),
    ),
  ]),
  vlan: v.intersect([
    VLANSchema,
    v.pipe(v.any(), v.description('The dedicated VLAN provisioned to the connection.')),
  ]),
})

export type AllocateConnectionOnInterconnectRequestSchema = v.InferOutput<
  typeof AllocateConnectionOnInterconnectRequestSchema
>

export const AllocateHostedConnectionRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect or LAG.')),
  ]),
  ownerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account ID of the customer for the connection.',
      ),
    ),
  ]),
  bandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(
      v.any(),
      v.description(
        'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection. ',
      ),
    ),
  ]),
  connectionName: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the hosted connection.')),
  ]),
  vlan: v.intersect([
    VLANSchema,
    v.pipe(v.any(), v.description('The dedicated VLAN provisioned to the hosted connection.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the connection.')),
    ]),
  ),
})

export type AllocateHostedConnectionRequestSchema = v.InferOutput<
  typeof AllocateHostedConnectionRequestSchema
>

export const DuplicateTagKeysExceptionSchema = v.any()

export type DuplicateTagKeysExceptionSchema = v.InferOutput<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsExceptionSchema = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const VirtualInterfaceIdSchema = v.string()

export type VirtualInterfaceIdSchema = v.InferOutput<typeof VirtualInterfaceIdSchema>

export const VirtualInterfaceTypeSchema = v.string()

export type VirtualInterfaceTypeSchema = v.InferOutput<typeof VirtualInterfaceTypeSchema>

export const VirtualInterfaceNameSchema = v.string()

export type VirtualInterfaceNameSchema = v.InferOutput<typeof VirtualInterfaceNameSchema>

export const ASNSchema = v.pipe(v.number(), v.integer())

export type ASNSchema = v.InferOutput<typeof ASNSchema>

export const LongAsnSchema = v.pipe(v.number(), v.integer())

export type LongAsnSchema = v.InferOutput<typeof LongAsnSchema>

export const BGPAuthKeySchema = v.string()

export type BGPAuthKeySchema = v.InferOutput<typeof BGPAuthKeySchema>

export const AmazonAddressSchema = v.string()

export type AmazonAddressSchema = v.InferOutput<typeof AmazonAddressSchema>

export const CustomerAddressSchema = v.string()

export type CustomerAddressSchema = v.InferOutput<typeof CustomerAddressSchema>

export const AddressFamilySchema = v.picklist(['ipv4', 'ipv6'])

export type AddressFamilySchema = v.InferOutput<typeof AddressFamilySchema>

export const VirtualInterfaceStateSchema = v.picklist([
  'confirming',
  'verifying',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'rejected',
  'unknown',
])

export type VirtualInterfaceStateSchema = v.InferOutput<typeof VirtualInterfaceStateSchema>

export const RouterConfigSchema = v.string()

export type RouterConfigSchema = v.InferOutput<typeof RouterConfigSchema>

export const MTUSchema = v.pipe(v.number(), v.integer())

export type MTUSchema = v.InferOutput<typeof MTUSchema>

export const BGPPeerIdSchema = v.string()

export type BGPPeerIdSchema = v.InferOutput<typeof BGPPeerIdSchema>

export const BGPPeerStateSchema = v.picklist([
  'verifying',
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type BGPPeerStateSchema = v.InferOutput<typeof BGPPeerStateSchema>

export const BGPStatusSchema = v.picklist(['up', 'down', 'unknown'])

export type BGPStatusSchema = v.InferOutput<typeof BGPStatusSchema>

export const BGPPeerSchema = v.pipe(
  v.partial(
    v.object({
      bgpPeerId: v.intersect([
        BGPPeerIdSchema,
        v.pipe(v.any(), v.description('The ID of the BGP peer.')),
      ]),
      asn: v.intersect([
        ASNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          ),
        ),
      ]),
      authKey: v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
      addressFamily: v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
      amazonAddress: v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
      customerAddress: v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
      bgpPeerState: v.intersect([
        BGPPeerStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>verifying</code>: The BGP peering addresses or ASN require validation before the BGP peer can be created. This state applies only to public virtual interfaces.</p> </li> <li> <p> <code>pending</code>: The BGP peer is created, and remains in this state until it is ready to be established.</p> </li> <li> <p> <code>available</code>: The BGP peer is ready to be established.</p> </li> <li> <p> <code>deleting</code>: The BGP peer is being deleted.</p> </li> <li> <p> <code>deleted</code>: The BGP peer is deleted and cannot be established.</p> </li> </ul>',
          ),
        ),
      ]),
      bgpStatus: v.intersect([
        BGPStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>up</code>: The BGP peer is established. This state does not indicate the state of the routing function. Ensure that you are receiving routes over the BGP session.</p> </li> <li> <p> <code>down</code>: The BGP peer is down.</p> </li> <li> <p> <code>unknown</code>: The BGP peer status is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      awsDeviceV2: v.intersect([
        AwsDeviceV2Schema,
        v.pipe(v.any(), v.description('The Direct Connect endpoint that terminates the BGP peer.')),
      ]),
      awsLogicalDeviceId: v.intersect([
        AwsLogicalDeviceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a BGP peer.'),
)

export type BGPPeerSchema = v.InferOutput<typeof BGPPeerSchema>

export const BGPPeerListSchema = v.array(BGPPeerSchema)

export type BGPPeerListSchema = v.InferOutput<typeof BGPPeerListSchema>

export const SiteLinkEnabledSchema = v.boolean()

export type SiteLinkEnabledSchema = v.InferOutput<typeof SiteLinkEnabledSchema>

export const VirtualInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the virtual interface.',
          ),
        ),
      ]),
      virtualInterfaceId: v.intersect([
        VirtualInterfaceIdSchema,
        v.pipe(v.any(), v.description('The ID of the virtual interface.')),
      ]),
      location: v.intersect([
        LocationCodeSchema,
        v.pipe(v.any(), v.description('The location of the connection.')),
      ]),
      connectionId: v.intersect([
        ConnectionIdSchema,
        v.pipe(v.any(), v.description('The ID of the connection.')),
      ]),
      virtualInterfaceType: v.intersect([
        VirtualInterfaceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of virtual interface. The possible values are <code>private</code> and <code>public</code>.',
          ),
        ),
      ]),
      virtualInterfaceName: v.intersect([
        VirtualInterfaceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          ),
        ),
      ]),
      vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
      asn: v.intersect([
        ASNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          ),
        ),
      ]),
      amazonSideAsn: v.intersect([
        LongAsnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The autonomous system number (ASN) for the Amazon side of the connection.',
          ),
        ),
      ]),
      authKey: v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
      amazonAddress: v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
      customerAddress: v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
      addressFamily: v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
      virtualInterfaceState: v.intersect([
        VirtualInterfaceStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      customerRouterConfig: v.intersect([
        RouterConfigSchema,
        v.pipe(v.any(), v.description('The customer router configuration.')),
      ]),
      mtu: v.intersect([
        MTUSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          ),
        ),
      ]),
      jumboFrameCapable: v.intersect([
        JumboFrameCapableSchema,
        v.pipe(v.any(), v.description('Indicates whether jumbo frames (9001 MTU) are supported.')),
      ]),
      virtualGatewayId: v.intersect([
        VirtualGatewayIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          ),
        ),
      ]),
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      routeFilterPrefixes: v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          ),
        ),
      ]),
      bgpPeers: v.intersect([
        BGPPeerListSchema,
        v.pipe(v.any(), v.description('The BGP peers configured on this virtual interface.')),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the virtual interface is located.'),
        ),
      ]),
      awsDeviceV2: v.intersect([
        AwsDeviceV2Schema,
        v.pipe(
          v.any(),
          v.description('The Direct Connect endpoint that terminates the physical connection.'),
        ),
      ]),
      awsLogicalDeviceId: v.intersect([
        AwsLogicalDeviceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the virtual interface.')),
      ]),
      siteLinkEnabled: v.intersect([
        SiteLinkEnabledSchema,
        v.pipe(v.any(), v.description('Indicates whether SiteLink is enabled.')),
      ]),
    }),
  ),
  v.description('Information about a virtual interface.'),
)

export type VirtualInterfaceSchema = v.InferOutput<typeof VirtualInterfaceSchema>

export const NewPrivateVirtualInterfaceAllocationSchema = v.pipe(
  v.object({
    virtualInterfaceName: v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        ),
      ),
    ]),
    vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
    asn: v.intersect([
      ASNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        ),
      ),
    ]),
    mtu: v.optional(
      v.intersect([
        MTUSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          ),
        ),
      ]),
    ),
    authKey: v.optional(
      v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
    ),
    amazonAddress: v.optional(
      v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
    ),
    addressFamily: v.optional(
      v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
    ),
    customerAddress: v.optional(
      v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the private virtual interface.')),
      ]),
    ),
  }),
  v.description('Information about a private virtual interface to be provisioned on a connection.'),
)

export type NewPrivateVirtualInterfaceAllocationSchema = v.InferOutput<
  typeof NewPrivateVirtualInterfaceAllocationSchema
>

export const AllocatePrivateVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the connection on which the private virtual interface is provisioned.',
      ),
    ),
  ]),
  ownerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account that owns the virtual private interface.',
      ),
    ),
  ]),
  newPrivateVirtualInterfaceAllocation: v.intersect([
    NewPrivateVirtualInterfaceAllocationSchema,
    v.pipe(v.any(), v.description('Information about the private virtual interface.')),
  ]),
})

export type AllocatePrivateVirtualInterfaceRequestSchema = v.InferOutput<
  typeof AllocatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceAllocationSchema = v.pipe(
  v.object({
    virtualInterfaceName: v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        ),
      ),
    ]),
    vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
    asn: v.intersect([
      ASNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        ),
      ),
    ]),
    authKey: v.optional(
      v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
    ),
    amazonAddress: v.optional(
      v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
    ),
    customerAddress: v.optional(
      v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
    ),
    addressFamily: v.optional(
      v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
    ),
    routeFilterPrefixes: v.optional(
      v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the public virtual interface.')),
      ]),
    ),
  }),
  v.description('Information about a public virtual interface to be provisioned on a connection.'),
)

export type NewPublicVirtualInterfaceAllocationSchema = v.InferOutput<
  typeof NewPublicVirtualInterfaceAllocationSchema
>

export const AllocatePublicVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the connection on which the public virtual interface is provisioned.',
      ),
    ),
  ]),
  ownerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account that owns the public virtual interface.',
      ),
    ),
  ]),
  newPublicVirtualInterfaceAllocation: v.intersect([
    NewPublicVirtualInterfaceAllocationSchema,
    v.pipe(v.any(), v.description('Information about the public virtual interface.')),
  ]),
})

export type AllocatePublicVirtualInterfaceRequestSchema = v.InferOutput<
  typeof AllocatePublicVirtualInterfaceRequestSchema
>

export const AllocateTransitVirtualInterfaceResultSchema = v.partial(
  v.object({ virtualInterface: VirtualInterfaceSchema }),
)

export type AllocateTransitVirtualInterfaceResultSchema = v.InferOutput<
  typeof AllocateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceAllocationSchema = v.pipe(
  v.partial(
    v.object({
      virtualInterfaceName: v.intersect([
        VirtualInterfaceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          ),
        ),
      ]),
      vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
      asn: v.intersect([
        ASNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          ),
        ),
      ]),
      mtu: v.intersect([
        MTUSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500. ',
          ),
        ),
      ]),
      authKey: v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
      amazonAddress: v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
      customerAddress: v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
      addressFamily: v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags associated with the transitive virtual interface.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a transit virtual interface to be provisioned on a connection.'),
)

export type NewTransitVirtualInterfaceAllocationSchema = v.InferOutput<
  typeof NewTransitVirtualInterfaceAllocationSchema
>

export const AllocateTransitVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the connection on which the transit virtual interface is provisioned.',
      ),
    ),
  ]),
  ownerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account that owns the transit virtual interface.',
      ),
    ),
  ]),
  newTransitVirtualInterfaceAllocation: v.intersect([
    NewTransitVirtualInterfaceAllocationSchema,
    v.pipe(v.any(), v.description('Information about the transit virtual interface.')),
  ]),
})

export type AllocateTransitVirtualInterfaceRequestSchema = v.InferOutput<
  typeof AllocateTransitVirtualInterfaceRequestSchema
>

export const AssociateConnectionWithLagRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  lagId: v.intersect([
    LagIdSchema,
    v.pipe(v.any(), v.description('The ID of the LAG with which to associate the connection.')),
  ]),
})

export type AssociateConnectionWithLagRequestSchema = v.InferOutput<
  typeof AssociateConnectionWithLagRequestSchema
>

export const AssociateHostedConnectionRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the hosted connection.')),
  ]),
  parentConnectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect or the LAG.')),
  ]),
})

export type AssociateHostedConnectionRequestSchema = v.InferOutput<
  typeof AssociateHostedConnectionRequestSchema
>

export const AssociateMacSecKeyResponseSchema = v.partial(
  v.object({
    connectionId: v.intersect([
      ConnectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        ),
      ),
    ]),
    macSecKeys: v.intersect([
      MacSecKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The MAC Security (MACsec) security keys associated with the dedicated connection.',
        ),
      ),
    ]),
  }),
)

export type AssociateMacSecKeyResponseSchema = v.InferOutput<
  typeof AssociateMacSecKeyResponseSchema
>

export const CakSchema = v.string()

export type CakSchema = v.InferOutput<typeof CakSchema>

export const AssociateMacSecKeyRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      ),
    ),
  ]),
  secretARN: v.optional(
    v.intersect([
      SecretARNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key to associate with the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve the MAC Security (MACsec) secret key.</p> <p>If you use this request parameter, you do not use the <code>ckn</code> and <code>cak</code> request parameters.</p>',
        ),
      ),
    ]),
  ),
  ckn: v.optional(
    v.intersect([
      CknSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The MAC Security (MACsec) CKN to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>cak</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        ),
      ),
    ]),
  ),
  cak: v.optional(
    v.intersect([
      CakSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The MAC Security (MACsec) CAK to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>ckn</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        ),
      ),
    ]),
  ),
})

export type AssociateMacSecKeyRequestSchema = v.InferOutput<typeof AssociateMacSecKeyRequestSchema>

export const AssociateVirtualInterfaceRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface.')),
  ]),
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the LAG or connection.')),
  ]),
})

export type AssociateVirtualInterfaceRequestSchema = v.InferOutput<
  typeof AssociateVirtualInterfaceRequestSchema
>

export const ConfirmConnectionResponseSchema = v.partial(
  v.object({
    connectionState: v.intersect([
      ConnectionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ConfirmConnectionResponseSchema = v.InferOutput<typeof ConfirmConnectionResponseSchema>

export const ConfirmConnectionRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the hosted connection.')),
  ]),
})

export type ConfirmConnectionRequestSchema = v.InferOutput<typeof ConfirmConnectionRequestSchema>

export const StatusSchema = v.pipe(v.string(), v.maxCodePoints(30))

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const ConfirmCustomerAgreementResponseSchema = v.partial(
  v.object({
    status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The status of the customer agreement when the connection was created. This will be either <code>signed</code> or <code>unsigned</code>. ',
        ),
      ),
    ]),
  }),
)

export type ConfirmCustomerAgreementResponseSchema = v.InferOutput<
  typeof ConfirmCustomerAgreementResponseSchema
>

export const AgreementNameSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type AgreementNameSchema = v.InferOutput<typeof AgreementNameSchema>

export const ConfirmCustomerAgreementRequestSchema = v.partial(
  v.object({
    agreementName: v.intersect([
      AgreementNameSchema,
      v.pipe(v.any(), v.description(' The name of the customer agreement. ')),
    ]),
  }),
)

export type ConfirmCustomerAgreementRequestSchema = v.InferOutput<
  typeof ConfirmCustomerAgreementRequestSchema
>

export const ConfirmPrivateVirtualInterfaceResponseSchema = v.partial(
  v.object({
    virtualInterfaceState: v.intersect([
      VirtualInterfaceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ConfirmPrivateVirtualInterfaceResponseSchema = v.InferOutput<
  typeof ConfirmPrivateVirtualInterfaceResponseSchema
>

export const ConfirmPrivateVirtualInterfaceRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface.')),
  ]),
  virtualGatewayId: v.optional(
    v.intersect([
      VirtualGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual private gateway.')),
    ]),
  ),
  directConnectGatewayId: v.optional(
    v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
  ),
})

export type ConfirmPrivateVirtualInterfaceRequestSchema = v.InferOutput<
  typeof ConfirmPrivateVirtualInterfaceRequestSchema
>

export const ConfirmPublicVirtualInterfaceResponseSchema = v.partial(
  v.object({
    virtualInterfaceState: v.intersect([
      VirtualInterfaceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ConfirmPublicVirtualInterfaceResponseSchema = v.InferOutput<
  typeof ConfirmPublicVirtualInterfaceResponseSchema
>

export const ConfirmPublicVirtualInterfaceRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface.')),
  ]),
})

export type ConfirmPublicVirtualInterfaceRequestSchema = v.InferOutput<
  typeof ConfirmPublicVirtualInterfaceRequestSchema
>

export const ConfirmTransitVirtualInterfaceResponseSchema = v.partial(
  v.object({
    virtualInterfaceState: v.intersect([
      VirtualInterfaceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ConfirmTransitVirtualInterfaceResponseSchema = v.InferOutput<
  typeof ConfirmTransitVirtualInterfaceResponseSchema
>

export const ConfirmTransitVirtualInterfaceRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface.')),
  ]),
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
  ]),
})

export type ConfirmTransitVirtualInterfaceRequestSchema = v.InferOutput<
  typeof ConfirmTransitVirtualInterfaceRequestSchema
>

export const CreateBGPPeerResponseSchema = v.partial(
  v.object({
    virtualInterface: v.intersect([
      VirtualInterfaceSchema,
      v.pipe(v.any(), v.description('The virtual interface.')),
    ]),
  }),
)

export type CreateBGPPeerResponseSchema = v.InferOutput<typeof CreateBGPPeerResponseSchema>

export const NewBGPPeerSchema = v.pipe(
  v.partial(
    v.object({
      asn: v.intersect([
        ASNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          ),
        ),
      ]),
      authKey: v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
      addressFamily: v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
      amazonAddress: v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
      customerAddress: v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
    }),
  ),
  v.description('Information about a new BGP peer.'),
)

export type NewBGPPeerSchema = v.InferOutput<typeof NewBGPPeerSchema>

export const CreateBGPPeerRequestSchema = v.partial(
  v.object({
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface.')),
    ]),
    newBGPPeer: v.intersect([
      NewBGPPeerSchema,
      v.pipe(v.any(), v.description('Information about the BGP peer.')),
    ]),
  }),
)

export type CreateBGPPeerRequestSchema = v.InferOutput<typeof CreateBGPPeerRequestSchema>

export const RequestMACSecSchema = v.boolean()

export type RequestMACSecSchema = v.InferOutput<typeof RequestMACSecSchema>

export const CreateConnectionRequestSchema = v.object({
  location: v.intersect([
    LocationCodeSchema,
    v.pipe(v.any(), v.description('The location of the connection.')),
  ]),
  bandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(v.any(), v.description('The bandwidth of the connection.')),
  ]),
  connectionName: v.intersect([
    ConnectionNameSchema,
    v.pipe(v.any(), v.description('The name of the connection.')),
  ]),
  lagId: v.optional(
    v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to associate with the lag.')),
    ]),
  ),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service provider associated with the requested connection.'),
      ),
    ]),
  ),
  requestMACSec: v.optional(
    v.intersect([
      RequestMACSecSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether you want the connection to support MAC Security (MACsec).</p> <p>MAC Security (MACsec) is only available on dedicated connections. For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateConnectionRequestSchema = v.InferOutput<typeof CreateConnectionRequestSchema>

export const DirectConnectGatewayNameSchema = v.string()

export type DirectConnectGatewayNameSchema = v.InferOutput<typeof DirectConnectGatewayNameSchema>

export const DirectConnectGatewayStateSchema = v.picklist([
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type DirectConnectGatewayStateSchema = v.InferOutput<typeof DirectConnectGatewayStateSchema>

export const DirectConnectGatewaySchema = v.pipe(
  v.partial(
    v.object({
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      directConnectGatewayName: v.intersect([
        DirectConnectGatewayNameSchema,
        v.pipe(v.any(), v.description('The name of the Direct Connect gateway.')),
      ]),
      amazonSideAsn: v.intersect([
        LongAsnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The autonomous system number (ASN) for the Amazon side of the connection.',
          ),
        ),
      ]),
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          ),
        ),
      ]),
      directConnectGatewayState: v.intersect([
        DirectConnectGatewayStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the Direct Connect gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: The initial state after calling <a>CreateDirectConnectGateway</a>.</p> </li> <li> <p> <code>available</code>: The Direct Connect gateway is ready for use.</p> </li> <li> <p> <code>deleting</code>: The initial state after calling <a>DeleteDirectConnectGateway</a>.</p> </li> <li> <p> <code>deleted</code>: The Direct Connect gateway is deleted and cannot pass traffic.</p> </li> </ul>',
          ),
        ),
      ]),
      stateChangeError: v.intersect([
        StateChangeErrorSchema,
        v.pipe(
          v.any(),
          v.description('The error message if the state of an object failed to advance.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  ),
)

export type DirectConnectGatewaySchema = v.InferOutput<typeof DirectConnectGatewaySchema>

export const CreateDirectConnectGatewayResultSchema = v.partial(
  v.object({
    directConnectGateway: v.intersect([
      DirectConnectGatewaySchema,
      v.pipe(v.any(), v.description('The Direct Connect gateway.')),
    ]),
  }),
)

export type CreateDirectConnectGatewayResultSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayResultSchema
>

export const CreateDirectConnectGatewayRequestSchema = v.object({
  directConnectGatewayName: v.intersect([
    DirectConnectGatewayNameSchema,
    v.pipe(v.any(), v.description('The name of the Direct Connect gateway.')),
  ]),
  amazonSideAsn: v.optional(
    v.intersect([
      LongAsnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The autonomous system number (ASN) for Border Gateway Protocol (BGP) to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294. The default is 64512.',
        ),
      ),
    ]),
  ),
})

export type CreateDirectConnectGatewayRequestSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayRequestSchema
>

export const CreateDirectConnectGatewayAssociationResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociation: v.intersect([
      DirectConnectGatewayAssociationSchema,
      v.pipe(v.any(), v.description('The association to be created.')),
    ]),
  }),
)

export type CreateDirectConnectGatewayAssociationResultSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayAssociationResultSchema
>

export const GatewayIdToAssociateSchema = v.string()

export type GatewayIdToAssociateSchema = v.InferOutput<typeof GatewayIdToAssociateSchema>

export const CreateDirectConnectGatewayAssociationRequestSchema = v.object({
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
  ]),
  gatewayId: v.optional(
    v.intersect([
      GatewayIdToAssociateSchema,
      v.pipe(v.any(), v.description('The ID of the virtual private gateway or transit gateway.')),
    ]),
  ),
  addAllowedPrefixesToDirectConnectGateway: v.optional(
    v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon VPC prefixes to advertise to the Direct Connect gateway</p> <p>This parameter is required when you create an association to a transit gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  virtualGatewayId: v.optional(
    v.intersect([
      VirtualGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual private gateway.')),
    ]),
  ),
})

export type CreateDirectConnectGatewayAssociationRequestSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayAssociationRequestSchema
>

export const DirectConnectGatewayAssociationProposalStateSchema = v.picklist([
  'requested',
  'accepted',
  'deleted',
])

export type DirectConnectGatewayAssociationProposalStateSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationProposalStateSchema
>

export const DirectConnectGatewayAssociationProposalSchema = v.pipe(
  v.partial(
    v.object({
      proposalId: v.intersect([
        DirectConnectGatewayAssociationProposalIdSchema,
        v.pipe(v.any(), v.description('The ID of the association proposal.')),
      ]),
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      directConnectGatewayOwnerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          ),
        ),
      ]),
      proposalState: v.intersect([
        DirectConnectGatewayAssociationProposalStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the proposal. The following are possible values:</p> <ul> <li> <p> <code>accepted</code>: The proposal has been accepted. The Direct Connect gateway association is available to use in this state.</p> </li> <li> <p> <code>deleted</code>: The proposal has been deleted by the owner that made the proposal. The Direct Connect gateway association cannot be used in this state.</p> </li> <li> <p> <code>requested</code>: The proposal has been requested. The Direct Connect gateway association cannot be used in this state.</p> </li> </ul>',
          ),
        ),
      ]),
      associatedGateway: v.intersect([
        AssociatedGatewaySchema,
        v.pipe(v.any(), v.description('Information about the associated gateway.')),
      ]),
      existingAllowedPrefixesToDirectConnectGateway: v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The existing Amazon VPC prefixes advertised to the Direct Connect gateway.',
          ),
        ),
      ]),
      requestedAllowedPrefixesToDirectConnectGateway: v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  ),
)

export type DirectConnectGatewayAssociationProposalSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationProposalSchema
>

export const CreateDirectConnectGatewayAssociationProposalResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociationProposal: v.intersect([
      DirectConnectGatewayAssociationProposalSchema,
      v.pipe(v.any(), v.description('Information about the Direct Connect gateway proposal.')),
    ]),
  }),
)

export type CreateDirectConnectGatewayAssociationProposalResultSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayAssociationProposalResultSchema
>

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = v.object({
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
  ]),
  directConnectGatewayOwnerAccount: v.intersect([
    OwnerAccountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
      ),
    ),
  ]),
  gatewayId: v.intersect([
    GatewayIdToAssociateSchema,
    v.pipe(v.any(), v.description('The ID of the virtual private gateway or transit gateway.')),
  ]),
  addAllowedPrefixesToDirectConnectGateway: v.optional(
    v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
      ),
    ]),
  ),
  removeAllowedPrefixesToDirectConnectGateway: v.optional(
    v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        ),
      ),
    ]),
  ),
})

export type CreateDirectConnectGatewayAssociationProposalRequestSchema = v.InferOutput<
  typeof CreateDirectConnectGatewayAssociationProposalRequestSchema
>

export const InterconnectNameSchema = v.string()

export type InterconnectNameSchema = v.InferOutput<typeof InterconnectNameSchema>

export const InterconnectStateSchema = v.picklist([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type InterconnectStateSchema = v.InferOutput<typeof InterconnectStateSchema>

export const InterconnectSchema = v.pipe(
  v.partial(
    v.object({
      interconnectId: v.intersect([
        InterconnectIdSchema,
        v.pipe(v.any(), v.description('The ID of the interconnect.')),
      ]),
      interconnectName: v.intersect([
        InterconnectNameSchema,
        v.pipe(v.any(), v.description('The name of the interconnect.')),
      ]),
      interconnectState: v.intersect([
        InterconnectStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the connection is located.'),
        ),
      ]),
      location: v.intersect([
        LocationCodeSchema,
        v.pipe(v.any(), v.description('The location of the connection.')),
      ]),
      bandwidth: v.intersect([
        BandwidthSchema,
        v.pipe(v.any(), v.description('The bandwidth of the connection.')),
      ]),
      loaIssueTime: v.intersect([
        LoaIssueTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          ),
        ),
      ]),
      lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
      awsDevice: v.intersect([
        AwsDeviceSchema,
        v.pipe(
          v.any(),
          v.description('The Direct Connect endpoint on which the physical connection terminates.'),
        ),
      ]),
      jumboFrameCapable: v.intersect([
        JumboFrameCapableSchema,
        v.pipe(v.any(), v.description('Indicates whether jumbo frames (9001 MTU) are supported.')),
      ]),
      awsDeviceV2: v.intersect([
        AwsDeviceV2Schema,
        v.pipe(
          v.any(),
          v.description('The Direct Connect endpoint that terminates the physical connection.'),
        ),
      ]),
      awsLogicalDeviceId: v.intersect([
        AwsLogicalDeviceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          ),
        ),
      ]),
      hasLogicalRedundancy: v.intersect([
        HasLogicalRedundancySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the interconnect supports a secondary BGP in the same address family (IPv4/IPv6).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the interconnect.')),
      ]),
      providerName: v.intersect([
        ProviderNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the service provider associated with the interconnect.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an interconnect.'),
)

export type InterconnectSchema = v.InferOutput<typeof InterconnectSchema>

export const CreateInterconnectRequestSchema = v.object({
  interconnectName: v.intersect([
    InterconnectNameSchema,
    v.pipe(v.any(), v.description('The name of the interconnect.')),
  ]),
  bandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(
      v.any(),
      v.description('The port bandwidth, in Gbps. The possible values are 1 and 10.'),
    ),
  ]),
  location: v.intersect([
    LocationCodeSchema,
    v.pipe(v.any(), v.description('The location of the interconnect.')),
  ]),
  lagId: v.optional(
    v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to associate with the interconnect.')),
    ]),
  ),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the service provider associated with the interconnect.'),
      ),
    ]),
  ),
})

export type CreateInterconnectRequestSchema = v.InferOutput<typeof CreateInterconnectRequestSchema>

export const CountSchema = v.pipe(v.number(), v.integer())

export type CountSchema = v.InferOutput<typeof CountSchema>

export const LagNameSchema = v.string()

export type LagNameSchema = v.InferOutput<typeof LagNameSchema>

export const LagStateSchema = v.picklist([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type LagStateSchema = v.InferOutput<typeof LagStateSchema>

export const ConnectionListSchema = v.array(ConnectionSchema)

export type ConnectionListSchema = v.InferOutput<typeof ConnectionListSchema>

export const BooleanFlagSchema = v.boolean()

export type BooleanFlagSchema = v.InferOutput<typeof BooleanFlagSchema>

export const LagSchema = v.pipe(
  v.partial(
    v.object({
      connectionsBandwidth: v.intersect([
        BandwidthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The individual bandwidth of the physical connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
          ),
        ),
      ]),
      numberOfConnections: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of physical dedicated connections bundled by the LAG, up to a maximum of 10.',
          ),
        ),
      ]),
      lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the LAG.'),
        ),
      ]),
      lagName: v.intersect([LagNameSchema, v.pipe(v.any(), v.description('The name of the LAG.'))]),
      lagState: v.intersect([
        LagStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the LAG. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of a LAG. The LAG stays in the requested state until the Letter of Authorization (LOA) is available.</p> </li> <li> <p> <code>pending</code>: The LAG has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is established and the LAG is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The LAG is being deleted.</p> </li> <li> <p> <code>deleted</code>: The LAG is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the LAG is not available.</p> </li> </ul>',
          ),
        ),
      ]),
      location: v.intersect([
        LocationCodeSchema,
        v.pipe(v.any(), v.description('The location of the LAG.')),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the connection is located.'),
        ),
      ]),
      minimumLinks: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.',
          ),
        ),
      ]),
      awsDevice: v.intersect([
        AwsDeviceSchema,
        v.pipe(v.any(), v.description('The Direct Connect endpoint that hosts the LAG.')),
      ]),
      awsDeviceV2: v.intersect([
        AwsDeviceV2Schema,
        v.pipe(v.any(), v.description('The Direct Connect endpoint that hosts the LAG.')),
      ]),
      awsLogicalDeviceId: v.intersect([
        AwsLogicalDeviceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          ),
        ),
      ]),
      connections: v.intersect([
        ConnectionListSchema,
        v.pipe(v.any(), v.description('The connections bundled by the LAG.')),
      ]),
      allowsHostedConnections: v.intersect([
        BooleanFlagSchema,
        v.pipe(v.any(), v.description('Indicates whether the LAG can host other connections.')),
      ]),
      jumboFrameCapable: v.intersect([
        JumboFrameCapableSchema,
        v.pipe(v.any(), v.description('Indicates whether jumbo frames (9001 MTU) are supported.')),
      ]),
      hasLogicalRedundancy: v.intersect([
        HasLogicalRedundancySchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the LAG.')),
      ]),
      providerName: v.intersect([
        ProviderNameSchema,
        v.pipe(v.any(), v.description('The name of the service provider associated with the LAG.')),
      ]),
      macSecCapable: v.intersect([
        MacSecCapableSchema,
        v.pipe(v.any(), v.description('Indicates whether the LAG supports MAC Security (MACsec).')),
      ]),
      encryptionMode: v.intersect([
        EncryptionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          ),
        ),
      ]),
      macSecKeys: v.intersect([
        MacSecKeyListSchema,
        v.pipe(
          v.any(),
          v.description('The MAC Security (MACsec) security keys associated with the LAG.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a link aggregation group (LAG).'),
)

export type LagSchema = v.InferOutput<typeof LagSchema>

export const CreateLagRequestSchema = v.object({
  numberOfConnections: v.intersect([
    CountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The number of physical dedicated connections initially provisioned and bundled by the LAG.',
      ),
    ),
  ]),
  location: v.intersect([
    LocationCodeSchema,
    v.pipe(v.any(), v.description('The location for the LAG.')),
  ]),
  connectionsBandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(
      v.any(),
      v.description(
        'The bandwidth of the individual physical dedicated connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
      ),
    ),
  ]),
  lagName: v.intersect([LagNameSchema, v.pipe(v.any(), v.description('The name of the LAG.'))]),
  connectionId: v.optional(
    v.intersect([
      ConnectionIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of an existing dedicated connection to migrate to the LAG.'),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to associate with the LAG.')),
    ]),
  ),
  childConnectionTags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to associate with the automtically created LAGs.')),
    ]),
  ),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(v.any(), v.description('The name of the service provider associated with the LAG.')),
    ]),
  ),
  requestMACSec: v.optional(
    v.intersect([
      RequestMACSecSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether the connection will support MAC Security (MACsec).</p> <note> <p>All connections in the LAG must be capable of supporting MAC Security (MACsec). For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreateLagRequestSchema = v.InferOutput<typeof CreateLagRequestSchema>

export const EnableSiteLinkSchema = v.boolean()

export type EnableSiteLinkSchema = v.InferOutput<typeof EnableSiteLinkSchema>

export const NewPrivateVirtualInterfaceSchema = v.pipe(
  v.object({
    virtualInterfaceName: v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        ),
      ),
    ]),
    vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
    asn: v.intersect([
      ASNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        ),
      ),
    ]),
    mtu: v.optional(
      v.intersect([
        MTUSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          ),
        ),
      ]),
    ),
    authKey: v.optional(
      v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
    ),
    amazonAddress: v.optional(
      v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
    ),
    customerAddress: v.optional(
      v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
    ),
    addressFamily: v.optional(
      v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
    ),
    virtualGatewayId: v.optional(
      v.intersect([
        VirtualGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the virtual private gateway.')),
      ]),
    ),
    directConnectGatewayId: v.optional(
      v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the private virtual interface.')),
      ]),
    ),
    enableSiteLink: v.optional(
      v.intersect([
        EnableSiteLinkSchema,
        v.pipe(v.any(), v.description('Indicates whether to enable or disable SiteLink.')),
      ]),
    ),
  }),
  v.description('Information about a private virtual interface.'),
)

export type NewPrivateVirtualInterfaceSchema = v.InferOutput<
  typeof NewPrivateVirtualInterfaceSchema
>

export const CreatePrivateVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  newPrivateVirtualInterface: v.intersect([
    NewPrivateVirtualInterfaceSchema,
    v.pipe(v.any(), v.description('Information about the private virtual interface.')),
  ]),
})

export type CreatePrivateVirtualInterfaceRequestSchema = v.InferOutput<
  typeof CreatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceSchema = v.pipe(
  v.object({
    virtualInterfaceName: v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        ),
      ),
    ]),
    vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
    asn: v.intersect([
      ASNSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        ),
      ),
    ]),
    authKey: v.optional(
      v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
    ),
    amazonAddress: v.optional(
      v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
    ),
    customerAddress: v.optional(
      v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
    ),
    addressFamily: v.optional(
      v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
    ),
    routeFilterPrefixes: v.optional(
      v.intersect([
        RouteFilterPrefixListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the public virtual interface.')),
      ]),
    ),
  }),
  v.description('Information about a public virtual interface.'),
)

export type NewPublicVirtualInterfaceSchema = v.InferOutput<typeof NewPublicVirtualInterfaceSchema>

export const CreatePublicVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  newPublicVirtualInterface: v.intersect([
    NewPublicVirtualInterfaceSchema,
    v.pipe(v.any(), v.description('Information about the public virtual interface.')),
  ]),
})

export type CreatePublicVirtualInterfaceRequestSchema = v.InferOutput<
  typeof CreatePublicVirtualInterfaceRequestSchema
>

export const CreateTransitVirtualInterfaceResultSchema = v.partial(
  v.object({ virtualInterface: VirtualInterfaceSchema }),
)

export type CreateTransitVirtualInterfaceResultSchema = v.InferOutput<
  typeof CreateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      virtualInterfaceName: v.intersect([
        VirtualInterfaceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          ),
        ),
      ]),
      vlan: v.intersect([VLANSchema, v.pipe(v.any(), v.description('The ID of the VLAN.'))]),
      asn: v.intersect([
        ASNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          ),
        ),
      ]),
      mtu: v.intersect([
        MTUSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          ),
        ),
      ]),
      authKey: v.intersect([
        BGPAuthKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          ),
        ),
      ]),
      amazonAddress: v.intersect([
        AmazonAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the Amazon interface.')),
      ]),
      customerAddress: v.intersect([
        CustomerAddressSchema,
        v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
      ]),
      addressFamily: v.intersect([
        AddressFamilySchema,
        v.pipe(v.any(), v.description('The address family for the BGP peer.')),
      ]),
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The tags associated with the transitive virtual interface.'),
        ),
      ]),
      enableSiteLink: v.intersect([
        EnableSiteLinkSchema,
        v.pipe(v.any(), v.description('Indicates whether to enable or disable SiteLink.')),
      ]),
    }),
  ),
  v.description('Information about a transit virtual interface.'),
)

export type NewTransitVirtualInterfaceSchema = v.InferOutput<
  typeof NewTransitVirtualInterfaceSchema
>

export const CreateTransitVirtualInterfaceRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  newTransitVirtualInterface: v.intersect([
    NewTransitVirtualInterfaceSchema,
    v.pipe(v.any(), v.description('Information about the transit virtual interface.')),
  ]),
})

export type CreateTransitVirtualInterfaceRequestSchema = v.InferOutput<
  typeof CreateTransitVirtualInterfaceRequestSchema
>

export const DeleteBGPPeerResponseSchema = v.partial(
  v.object({
    virtualInterface: v.intersect([
      VirtualInterfaceSchema,
      v.pipe(v.any(), v.description('The virtual interface.')),
    ]),
  }),
)

export type DeleteBGPPeerResponseSchema = v.InferOutput<typeof DeleteBGPPeerResponseSchema>

export const DeleteBGPPeerRequestSchema = v.partial(
  v.object({
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface.')),
    ]),
    asn: v.intersect([
      ASNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        ),
      ),
    ]),
    customerAddress: v.intersect([
      CustomerAddressSchema,
      v.pipe(v.any(), v.description('The IP address assigned to the customer interface.')),
    ]),
    bgpPeerId: v.intersect([
      BGPPeerIdSchema,
      v.pipe(v.any(), v.description('The ID of the BGP peer.')),
    ]),
  }),
)

export type DeleteBGPPeerRequestSchema = v.InferOutput<typeof DeleteBGPPeerRequestSchema>

export const DeleteConnectionRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
})

export type DeleteConnectionRequestSchema = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteDirectConnectGatewayResultSchema = v.partial(
  v.object({
    directConnectGateway: v.intersect([
      DirectConnectGatewaySchema,
      v.pipe(v.any(), v.description('The Direct Connect gateway.')),
    ]),
  }),
)

export type DeleteDirectConnectGatewayResultSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayResultSchema
>

export const DeleteDirectConnectGatewayRequestSchema = v.object({
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
  ]),
})

export type DeleteDirectConnectGatewayRequestSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayRequestSchema
>

export const DeleteDirectConnectGatewayAssociationResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociation: v.intersect([
      DirectConnectGatewayAssociationSchema,
      v.pipe(v.any(), v.description('Information about the deleted association.')),
    ]),
  }),
)

export type DeleteDirectConnectGatewayAssociationResultSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayAssociationResultSchema
>

export const DeleteDirectConnectGatewayAssociationRequestSchema = v.partial(
  v.object({
    associationId: v.intersect([
      DirectConnectGatewayAssociationIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway association.')),
    ]),
    directConnectGatewayId: v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
    virtualGatewayId: v.intersect([
      VirtualGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual private gateway.')),
    ]),
  }),
)

export type DeleteDirectConnectGatewayAssociationRequestSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayAssociationRequestSchema
>

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociationProposal: v.intersect([
      DirectConnectGatewayAssociationProposalSchema,
      v.pipe(v.any(), v.description('The ID of the associated gateway.')),
    ]),
  }),
)

export type DeleteDirectConnectGatewayAssociationProposalResultSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayAssociationProposalResultSchema
>

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = v.object({
  proposalId: v.intersect([
    DirectConnectGatewayAssociationProposalIdSchema,
    v.pipe(v.any(), v.description('The ID of the proposal.')),
  ]),
})

export type DeleteDirectConnectGatewayAssociationProposalRequestSchema = v.InferOutput<
  typeof DeleteDirectConnectGatewayAssociationProposalRequestSchema
>

export const DeleteInterconnectResponseSchema = v.partial(
  v.object({
    interconnectState: v.intersect([
      InterconnectStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DeleteInterconnectResponseSchema = v.InferOutput<
  typeof DeleteInterconnectResponseSchema
>

export const DeleteInterconnectRequestSchema = v.object({
  interconnectId: v.intersect([
    InterconnectIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect.')),
  ]),
})

export type DeleteInterconnectRequestSchema = v.InferOutput<typeof DeleteInterconnectRequestSchema>

export const DeleteLagRequestSchema = v.object({
  lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
})

export type DeleteLagRequestSchema = v.InferOutput<typeof DeleteLagRequestSchema>

export const DeleteVirtualInterfaceResponseSchema = v.partial(
  v.object({
    virtualInterfaceState: v.intersect([
      VirtualInterfaceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DeleteVirtualInterfaceResponseSchema = v.InferOutput<
  typeof DeleteVirtualInterfaceResponseSchema
>

export const DeleteVirtualInterfaceRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface.')),
  ]),
})

export type DeleteVirtualInterfaceRequestSchema = v.InferOutput<
  typeof DeleteVirtualInterfaceRequestSchema
>

export const LoaContentSchema = v.string()

export type LoaContentSchema = v.InferOutput<typeof LoaContentSchema>

export const LoaContentTypeSchema = v.literal('application/pdf')

export type LoaContentTypeSchema = v.InferOutput<typeof LoaContentTypeSchema>

export const LoaSchema = v.pipe(
  v.partial(
    v.object({
      loaContent: v.intersect([
        LoaContentSchema,
        v.pipe(v.any(), v.description('The binary contents of the LOA-CFA document.')),
      ]),
      loaContentType: v.intersect([
        LoaContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  ),
)

export type LoaSchema = v.InferOutput<typeof LoaSchema>

export const DescribeConnectionLoaResponseSchema = v.partial(
  v.object({
    loa: v.intersect([
      LoaSchema,
      v.pipe(
        v.any(),
        v.description('The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).'),
      ),
    ]),
  }),
)

export type DescribeConnectionLoaResponseSchema = v.InferOutput<
  typeof DescribeConnectionLoaResponseSchema
>

export const DescribeConnectionLoaRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the APN partner or service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        ),
      ),
    ]),
  ),
  loaContentType: v.optional(
    v.intersect([
      LoaContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        ),
      ),
    ]),
  ),
})

export type DescribeConnectionLoaRequestSchema = v.InferOutput<
  typeof DescribeConnectionLoaRequestSchema
>

export const ConnectionsSchema = v.partial(
  v.object({
    connections: v.intersect([
      ConnectionListSchema,
      v.pipe(v.any(), v.description('The connections.')),
    ]),
  }),
)

export type ConnectionsSchema = v.InferOutput<typeof ConnectionsSchema>

export const DescribeConnectionsRequestSchema = v.partial(
  v.object({
    connectionId: v.intersect([
      ConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the connection.')),
    ]),
  }),
)

export type DescribeConnectionsRequestSchema = v.InferOutput<
  typeof DescribeConnectionsRequestSchema
>

export const DescribeConnectionsOnInterconnectRequestSchema = v.object({
  interconnectId: v.intersect([
    InterconnectIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect.')),
  ]),
})

export type DescribeConnectionsOnInterconnectRequestSchema = v.InferOutput<
  typeof DescribeConnectionsOnInterconnectRequestSchema
>

export const CustomerAgreementSchema = v.pipe(
  v.partial(
    v.object({
      agreementName: v.intersect([
        AgreementNameSchema,
        v.pipe(v.any(), v.description('The name of the agreement.')),
      ]),
      status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the customer agreement. This will be either <code>signed</code> or <code>unsigned</code> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The name and status of a customer agreement. '),
)

export type CustomerAgreementSchema = v.InferOutput<typeof CustomerAgreementSchema>

export const AgreementListSchema = v.array(CustomerAgreementSchema)

export type AgreementListSchema = v.InferOutput<typeof AgreementListSchema>

export const NniPartnerTypeSchema = v.picklist(['v1', 'v2', 'nonPartner'])

export type NniPartnerTypeSchema = v.InferOutput<typeof NniPartnerTypeSchema>

export const DescribeCustomerMetadataResponseSchema = v.partial(
  v.object({
    agreements: v.intersect([
      AgreementListSchema,
      v.pipe(v.any(), v.description('The list of customer agreements.')),
    ]),
    nniPartnerType: v.intersect([
      NniPartnerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of network-to-network interface (NNI) partner. The partner type will be one of the following:</p> <ul> <li> <p>V1: This partner can only allocate 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, or 500Mbps subgigabit connections.</p> </li> <li> <p>V2: This partner can only allocate 1GB, 2GB, 5GB, or 10GB hosted connections.</p> </li> <li> <p>nonPartner: The customer is not a partner.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type DescribeCustomerMetadataResponseSchema = v.InferOutput<
  typeof DescribeCustomerMetadataResponseSchema
>

export const DirectConnectGatewayAssociationProposalListSchema = v.array(
  DirectConnectGatewayAssociationProposalSchema,
)

export type DirectConnectGatewayAssociationProposalListSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationProposalListSchema
>

export const PaginationTokenSchema = v.string()

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociationProposals: v.intersect([
      DirectConnectGatewayAssociationProposalListSchema,
      v.pipe(v.any(), v.description('Describes the Direct Connect gateway association proposals.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAssociationProposalsResultSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAssociationProposalsResultSchema
>

export const AssociatedGatewayIdSchema = v.string()

export type AssociatedGatewayIdSchema = v.InferOutput<typeof AssociatedGatewayIdSchema>

export const MaxResultSetSizeSchema = v.pipe(v.number(), v.integer())

export type MaxResultSetSizeSchema = v.InferOutput<typeof MaxResultSetSizeSchema>

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = v.partial(
  v.object({
    directConnectGatewayId: v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
    proposalId: v.intersect([
      DirectConnectGatewayAssociationProposalIdSchema,
      v.pipe(v.any(), v.description('The ID of the proposal.')),
    ]),
    associatedGatewayId: v.intersect([
      AssociatedGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the associated gateway.')),
    ]),
    maxResults: v.intersect([
      MaxResultSetSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAssociationProposalsRequestSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAssociationProposalsRequestSchema
>

export const DirectConnectGatewayAssociationListSchema = v.array(
  DirectConnectGatewayAssociationSchema,
)

export type DirectConnectGatewayAssociationListSchema = v.InferOutput<
  typeof DirectConnectGatewayAssociationListSchema
>

export const DescribeDirectConnectGatewayAssociationsResultSchema = v.partial(
  v.object({
    directConnectGatewayAssociations: v.intersect([
      DirectConnectGatewayAssociationListSchema,
      v.pipe(v.any(), v.description('Information about the associations.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next page.')),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAssociationsResultSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAssociationsResultSchema
>

export const DescribeDirectConnectGatewayAssociationsRequestSchema = v.partial(
  v.object({
    associationId: v.intersect([
      DirectConnectGatewayAssociationIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway association.')),
    ]),
    associatedGatewayId: v.intersect([
      AssociatedGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the associated gateway.')),
    ]),
    directConnectGatewayId: v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
    maxResults: v.intersect([
      MaxResultSetSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token provided in the previous call to retrieve the next page.'),
      ),
    ]),
    virtualGatewayId: v.intersect([
      VirtualGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual private gateway or transit gateway.')),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAssociationsRequestSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAssociationsRequestSchema
>

export const VirtualInterfaceRegionSchema = v.string()

export type VirtualInterfaceRegionSchema = v.InferOutput<typeof VirtualInterfaceRegionSchema>

export const DirectConnectGatewayAttachmentStateSchema = v.picklist([
  'attaching',
  'attached',
  'detaching',
  'detached',
])

export type DirectConnectGatewayAttachmentStateSchema = v.InferOutput<
  typeof DirectConnectGatewayAttachmentStateSchema
>

export const DirectConnectGatewayAttachmentTypeSchema = v.picklist([
  'TransitVirtualInterface',
  'PrivateVirtualInterface',
])

export type DirectConnectGatewayAttachmentTypeSchema = v.InferOutput<
  typeof DirectConnectGatewayAttachmentTypeSchema
>

export const DirectConnectGatewayAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      directConnectGatewayId: v.intersect([
        DirectConnectGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
      ]),
      virtualInterfaceId: v.intersect([
        VirtualInterfaceIdSchema,
        v.pipe(v.any(), v.description('The ID of the virtual interface.')),
      ]),
      virtualInterfaceRegion: v.intersect([
        VirtualInterfaceRegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the virtual interface is located.'),
        ),
      ]),
      virtualInterfaceOwnerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon Web Services account that owns the virtual interface.',
          ),
        ),
      ]),
      attachmentState: v.intersect([
        DirectConnectGatewayAttachmentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the attachment. The following are the possible values:</p> <ul> <li> <p> <code>attaching</code>: The initial state after a virtual interface is created using the Direct Connect gateway.</p> </li> <li> <p> <code>attached</code>: The Direct Connect gateway and virtual interface are attached and ready to pass traffic.</p> </li> <li> <p> <code>detaching</code>: The initial state after calling <a>DeleteVirtualInterface</a>.</p> </li> <li> <p> <code>detached</code>: The virtual interface is detached from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual interface is stopped.</p> </li> </ul>',
          ),
        ),
      ]),
      attachmentType: v.intersect([
        DirectConnectGatewayAttachmentTypeSchema,
        v.pipe(v.any(), v.description('The type of attachment.')),
      ]),
      stateChangeError: v.intersect([
        StateChangeErrorSchema,
        v.pipe(
          v.any(),
          v.description('The error message if the state of an object failed to advance.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  ),
)

export type DirectConnectGatewayAttachmentSchema = v.InferOutput<
  typeof DirectConnectGatewayAttachmentSchema
>

export const DirectConnectGatewayAttachmentListSchema = v.array(
  DirectConnectGatewayAttachmentSchema,
)

export type DirectConnectGatewayAttachmentListSchema = v.InferOutput<
  typeof DirectConnectGatewayAttachmentListSchema
>

export const DescribeDirectConnectGatewayAttachmentsResultSchema = v.partial(
  v.object({
    directConnectGatewayAttachments: v.intersect([
      DirectConnectGatewayAttachmentListSchema,
      v.pipe(v.any(), v.description('The attachments.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next page.')),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAttachmentsResultSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAttachmentsResultSchema
>

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = v.partial(
  v.object({
    directConnectGatewayId: v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface.')),
    ]),
    maxResults: v.intersect([
      MaxResultSetSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token provided in the previous call to retrieve the next page.'),
      ),
    ]),
  }),
)

export type DescribeDirectConnectGatewayAttachmentsRequestSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewayAttachmentsRequestSchema
>

export const DirectConnectGatewayListSchema = v.array(DirectConnectGatewaySchema)

export type DirectConnectGatewayListSchema = v.InferOutput<typeof DirectConnectGatewayListSchema>

export const DescribeDirectConnectGatewaysResultSchema = v.partial(
  v.object({
    directConnectGateways: v.intersect([
      DirectConnectGatewayListSchema,
      v.pipe(v.any(), v.description('The Direct Connect gateways.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next page.')),
    ]),
  }),
)

export type DescribeDirectConnectGatewaysResultSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewaysResultSchema
>

export const DescribeDirectConnectGatewaysRequestSchema = v.partial(
  v.object({
    directConnectGatewayId: v.intersect([
      DirectConnectGatewayIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway.')),
    ]),
    maxResults: v.intersect([
      MaxResultSetSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description('The token provided in the previous call to retrieve the next page.'),
      ),
    ]),
  }),
)

export type DescribeDirectConnectGatewaysRequestSchema = v.InferOutput<
  typeof DescribeDirectConnectGatewaysRequestSchema
>

export const DescribeHostedConnectionsRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect or LAG.')),
  ]),
})

export type DescribeHostedConnectionsRequestSchema = v.InferOutput<
  typeof DescribeHostedConnectionsRequestSchema
>

export const DescribeInterconnectLoaResponseSchema = v.partial(
  v.object({
    loa: v.intersect([
      LoaSchema,
      v.pipe(
        v.any(),
        v.description('The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).'),
      ),
    ]),
  }),
)

export type DescribeInterconnectLoaResponseSchema = v.InferOutput<
  typeof DescribeInterconnectLoaResponseSchema
>

export const DescribeInterconnectLoaRequestSchema = v.object({
  interconnectId: v.intersect([
    InterconnectIdSchema,
    v.pipe(v.any(), v.description('The ID of the interconnect.')),
  ]),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service provider who establishes connectivity on your behalf. If you supply this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        ),
      ),
    ]),
  ),
  loaContentType: v.optional(
    v.intersect([
      LoaContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        ),
      ),
    ]),
  ),
})

export type DescribeInterconnectLoaRequestSchema = v.InferOutput<
  typeof DescribeInterconnectLoaRequestSchema
>

export const InterconnectListSchema = v.array(InterconnectSchema)

export type InterconnectListSchema = v.InferOutput<typeof InterconnectListSchema>

export const InterconnectsSchema = v.partial(
  v.object({
    interconnects: v.intersect([
      InterconnectListSchema,
      v.pipe(v.any(), v.description('The interconnects.')),
    ]),
  }),
)

export type InterconnectsSchema = v.InferOutput<typeof InterconnectsSchema>

export const DescribeInterconnectsRequestSchema = v.partial(
  v.object({
    interconnectId: v.intersect([
      InterconnectIdSchema,
      v.pipe(v.any(), v.description('The ID of the interconnect.')),
    ]),
  }),
)

export type DescribeInterconnectsRequestSchema = v.InferOutput<
  typeof DescribeInterconnectsRequestSchema
>

export const LagListSchema = v.array(LagSchema)

export type LagListSchema = v.InferOutput<typeof LagListSchema>

export const LagsSchema = v.partial(
  v.object({ lags: v.intersect([LagListSchema, v.pipe(v.any(), v.description('The LAGs.'))]) }),
)

export type LagsSchema = v.InferOutput<typeof LagsSchema>

export const DescribeLagsRequestSchema = v.partial(
  v.object({
    lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
  }),
)

export type DescribeLagsRequestSchema = v.InferOutput<typeof DescribeLagsRequestSchema>

export const DescribeLoaRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of a connection, LAG, or interconnect.')),
  ]),
  providerName: v.optional(
    v.intersect([
      ProviderNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        ),
      ),
    ]),
  ),
  loaContentType: v.optional(
    v.intersect([
      LoaContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        ),
      ),
    ]),
  ),
})

export type DescribeLoaRequestSchema = v.InferOutput<typeof DescribeLoaRequestSchema>

export const LocationNameSchema = v.string()

export type LocationNameSchema = v.InferOutput<typeof LocationNameSchema>

export const PortSpeedSchema = v.string()

export type PortSpeedSchema = v.InferOutput<typeof PortSpeedSchema>

export const AvailablePortSpeedsSchema = v.array(PortSpeedSchema)

export type AvailablePortSpeedsSchema = v.InferOutput<typeof AvailablePortSpeedsSchema>

export const ProviderListSchema = v.array(ProviderNameSchema)

export type ProviderListSchema = v.InferOutput<typeof ProviderListSchema>

export const AvailableMacSecPortSpeedsSchema = v.array(PortSpeedSchema)

export type AvailableMacSecPortSpeedsSchema = v.InferOutput<typeof AvailableMacSecPortSpeedsSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      locationCode: v.intersect([
        LocationCodeSchema,
        v.pipe(v.any(), v.description('The code for the location.')),
      ]),
      locationName: v.intersect([
        LocationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the location. This includes the name of the colocation partner and the physical site of the building.',
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region for the location.')),
      ]),
      availablePortSpeeds: v.intersect([
        AvailablePortSpeedsSchema,
        v.pipe(v.any(), v.description('The available port speeds for the location.')),
      ]),
      availableProviders: v.intersect([
        ProviderListSchema,
        v.pipe(v.any(), v.description('The name of the service provider for the location.')),
      ]),
      availableMacSecPortSpeeds: v.intersect([
        AvailableMacSecPortSpeedsSchema,
        v.pipe(
          v.any(),
          v.description('The available MAC Security (MACsec) port speeds for the location.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an Direct Connect location.'),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const LocationListSchema = v.array(LocationSchema)

export type LocationListSchema = v.InferOutput<typeof LocationListSchema>

export const LocationsSchema = v.partial(
  v.object({
    locations: v.intersect([LocationListSchema, v.pipe(v.any(), v.description('The locations.'))]),
  }),
)

export type LocationsSchema = v.InferOutput<typeof LocationsSchema>

export const VendorSchema = v.string()

export type VendorSchema = v.InferOutput<typeof VendorSchema>

export const PlatformSchema = v.string()

export type PlatformSchema = v.InferOutput<typeof PlatformSchema>

export const SoftwareSchema = v.string()

export type SoftwareSchema = v.InferOutput<typeof SoftwareSchema>

export const XsltTemplateNameSchema = v.string()

export type XsltTemplateNameSchema = v.InferOutput<typeof XsltTemplateNameSchema>

export const XsltTemplateNameForMacSecSchema = v.string()

export type XsltTemplateNameForMacSecSchema = v.InferOutput<typeof XsltTemplateNameForMacSecSchema>

export const RouterTypeIdentifierSchema = v.string()

export type RouterTypeIdentifierSchema = v.InferOutput<typeof RouterTypeIdentifierSchema>

export const RouterTypeSchema = v.pipe(
  v.partial(
    v.object({
      vendor: v.intersect([
        VendorSchema,
        v.pipe(v.any(), v.description("The vendor for the virtual interface's router.")),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(v.any(), v.description('The virtual interface router platform.')),
      ]),
      software: v.intersect([
        SoftwareSchema,
        v.pipe(v.any(), v.description('The router software. ')),
      ]),
      xsltTemplateName: v.intersect([
        XsltTemplateNameSchema,
        v.pipe(v.any(), v.description("The template for the virtual interface's router.")),
      ]),
      xsltTemplateNameForMacSec: v.intersect([
        XsltTemplateNameForMacSecSchema,
        v.pipe(
          v.any(),
          v.description("The MAC Security (MACsec) template for the virtual interface's router."),
        ),
      ]),
      routerTypeIdentifier: v.intersect([
        RouterTypeIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the virtual router.'),
)

export type RouterTypeSchema = v.InferOutput<typeof RouterTypeSchema>

export const DescribeRouterConfigurationResponseSchema = v.partial(
  v.object({
    customerRouterConfig: v.intersect([
      RouterConfigSchema,
      v.pipe(v.any(), v.description('The customer router configuration.')),
    ]),
    router: v.intersect([
      RouterTypeSchema,
      v.pipe(v.any(), v.description('The details about the router.')),
    ]),
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID assigned to the virtual interface.')),
    ]),
    virtualInterfaceName: v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(v.any(), v.description("Provides the details about a virtual interface's router.")),
    ]),
  }),
)

export type DescribeRouterConfigurationResponseSchema = v.InferOutput<
  typeof DescribeRouterConfigurationResponseSchema
>

export const DescribeRouterConfigurationRequestSchema = v.pipe(
  v.object({
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface.')),
    ]),
    routerTypeIdentifier: v.optional(
      v.intersect([
        RouterTypeIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description("Provides the details about a virtual interface's router."),
)

export type DescribeRouterConfigurationRequestSchema = v.InferOutput<
  typeof DescribeRouterConfigurationRequestSchema
>

export const ResourceArnSchema = v.string()

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const ResourceTagSchema = v.pipe(
  v.partial(
    v.object({
      resourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
    }),
  ),
  v.description('Information about a tag associated with an Direct Connect resource.'),
)

export type ResourceTagSchema = v.InferOutput<typeof ResourceTagSchema>

export const ResourceTagListSchema = v.array(ResourceTagSchema)

export type ResourceTagListSchema = v.InferOutput<typeof ResourceTagListSchema>

export const DescribeTagsResponseSchema = v.partial(
  v.object({
    resourceTags: v.intersect([
      ResourceTagListSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type DescribeTagsResponseSchema = v.InferOutput<typeof DescribeTagsResponseSchema>

export const ResourceArnListSchema = v.array(ResourceArnSchema)

export type ResourceArnListSchema = v.InferOutput<typeof ResourceArnListSchema>

export const DescribeTagsRequestSchema = v.object({
  resourceArns: v.intersect([
    ResourceArnListSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the resources.')),
  ]),
})

export type DescribeTagsRequestSchema = v.InferOutput<typeof DescribeTagsRequestSchema>

export const VirtualGatewayStateSchema = v.string()

export type VirtualGatewayStateSchema = v.InferOutput<typeof VirtualGatewayStateSchema>

export const VirtualGatewaySchema = v.pipe(
  v.partial(
    v.object({
      virtualGatewayId: v.intersect([
        VirtualGatewayIdSchema,
        v.pipe(v.any(), v.description('The ID of the virtual private gateway.')),
      ]),
      virtualGatewayState: v.intersect([
        VirtualGatewayStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the virtual private gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: Initial state after creating the virtual private gateway.</p> </li> <li> <p> <code>available</code>: Ready for use by a private virtual interface.</p> </li> <li> <p> <code>deleting</code>: Initial state after deleting the virtual private gateway.</p> </li> <li> <p> <code>deleted</code>: The virtual private gateway is deleted. The private virtual interface is unable to send traffic over this gateway.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a virtual private gateway for a private virtual interface.'),
)

export type VirtualGatewaySchema = v.InferOutput<typeof VirtualGatewaySchema>

export const VirtualGatewayListSchema = v.array(VirtualGatewaySchema)

export type VirtualGatewayListSchema = v.InferOutput<typeof VirtualGatewayListSchema>

export const VirtualGatewaysSchema = v.partial(
  v.object({
    virtualGateways: v.intersect([
      VirtualGatewayListSchema,
      v.pipe(v.any(), v.description('The virtual private gateways.')),
    ]),
  }),
)

export type VirtualGatewaysSchema = v.InferOutput<typeof VirtualGatewaysSchema>

export const VirtualInterfaceListSchema = v.array(VirtualInterfaceSchema)

export type VirtualInterfaceListSchema = v.InferOutput<typeof VirtualInterfaceListSchema>

export const VirtualInterfacesSchema = v.partial(
  v.object({
    virtualInterfaces: v.intersect([
      VirtualInterfaceListSchema,
      v.pipe(v.any(), v.description('The virtual interfaces')),
    ]),
  }),
)

export type VirtualInterfacesSchema = v.InferOutput<typeof VirtualInterfacesSchema>

export const DescribeVirtualInterfacesRequestSchema = v.partial(
  v.object({
    connectionId: v.intersect([
      ConnectionIdSchema,
      v.pipe(v.any(), v.description('The ID of the connection.')),
    ]),
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface.')),
    ]),
  }),
)

export type DescribeVirtualInterfacesRequestSchema = v.InferOutput<
  typeof DescribeVirtualInterfacesRequestSchema
>

export const DisassociateConnectionFromLagRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection.')),
  ]),
  lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
})

export type DisassociateConnectionFromLagRequestSchema = v.InferOutput<
  typeof DisassociateConnectionFromLagRequestSchema
>

export const DisassociateMacSecKeyResponseSchema = v.partial(
  v.object({
    connectionId: v.intersect([
      ConnectionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        ),
      ),
    ]),
    macSecKeys: v.intersect([
      MacSecKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The MAC Security (MACsec) security keys no longer associated with the dedicated connection.',
        ),
      ),
    ]),
  }),
)

export type DisassociateMacSecKeyResponseSchema = v.InferOutput<
  typeof DisassociateMacSecKeyResponseSchema
>

export const DisassociateMacSecKeyRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      ),
    ),
  ]),
  secretARN: v.intersect([
    SecretARNSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.</p> <p>You can use <a>DescribeConnections</a> to retrieve the ARN of the MAC Security (MACsec) secret key.</p>',
      ),
    ),
  ]),
})

export type DisassociateMacSecKeyRequestSchema = v.InferOutput<
  typeof DisassociateMacSecKeyRequestSchema
>

export const TestIdSchema = v.string()

export type TestIdSchema = v.InferOutput<typeof TestIdSchema>

export const BGPPeerIdListSchema = v.array(BGPPeerIdSchema)

export type BGPPeerIdListSchema = v.InferOutput<typeof BGPPeerIdListSchema>

export const FailureTestHistoryStatusSchema = v.string()

export type FailureTestHistoryStatusSchema = v.InferOutput<typeof FailureTestHistoryStatusSchema>

export const TestDurationSchema = v.pipe(v.number(), v.integer())

export type TestDurationSchema = v.InferOutput<typeof TestDurationSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTimeSchema = v.InferOutput<typeof StartTimeSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTimeSchema = v.InferOutput<typeof EndTimeSchema>

export const VirtualInterfaceTestHistorySchema = v.pipe(
  v.partial(
    v.object({
      testId: v.intersect([
        TestIdSchema,
        v.pipe(v.any(), v.description('The ID of the virtual interface failover test.')),
      ]),
      virtualInterfaceId: v.intersect([
        VirtualInterfaceIdSchema,
        v.pipe(v.any(), v.description('The ID of the tested virtual interface.')),
      ]),
      bgpPeers: v.intersect([
        BGPPeerIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The BGP peers that were put in the DOWN state as part of the virtual interface failover test.',
          ),
        ),
      ]),
      status: v.intersect([
        FailureTestHistoryStatusSchema,
        v.pipe(v.any(), v.description('The status of the virtual interface failover test.')),
      ]),
      ownerAccount: v.intersect([
        OwnerAccountSchema,
        v.pipe(v.any(), v.description('The owner ID of the tested virtual interface.')),
      ]),
      testDurationInMinutes: v.intersect([
        TestDurationSchema,
        v.pipe(
          v.any(),
          v.description('The time that the virtual interface failover test ran in minutes.'),
        ),
      ]),
      startTime: v.intersect([
        StartTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time that the virtual interface moves to the DOWN state.'),
        ),
      ]),
      endTime: v.intersect([
        EndTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time that the virtual interface moves out of the DOWN state.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the virtual interface failover test.'),
)

export type VirtualInterfaceTestHistorySchema = v.InferOutput<
  typeof VirtualInterfaceTestHistorySchema
>

export const VirtualInterfaceTestHistoryListSchema = v.array(VirtualInterfaceTestHistorySchema)

export type VirtualInterfaceTestHistoryListSchema = v.InferOutput<
  typeof VirtualInterfaceTestHistoryListSchema
>

export const ListVirtualInterfaceTestHistoryResponseSchema = v.partial(
  v.object({
    virtualInterfaceTestHistory: v.intersect([
      VirtualInterfaceTestHistoryListSchema,
      v.pipe(v.any(), v.description('The ID of the tested virtual interface.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListVirtualInterfaceTestHistoryResponseSchema = v.InferOutput<
  typeof ListVirtualInterfaceTestHistoryResponseSchema
>

export const ListVirtualInterfaceTestHistoryRequestSchema = v.partial(
  v.object({
    testId: v.intersect([
      TestIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface failover test.')),
    ]),
    virtualInterfaceId: v.intersect([
      VirtualInterfaceIdSchema,
      v.pipe(v.any(), v.description('The ID of the virtual interface that was tested.')),
    ]),
    bgpPeers: v.intersect([
      BGPPeerIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The BGP peers that were placed in the DOWN state during the virtual interface failover test.',
        ),
      ),
    ]),
    status: v.intersect([
      FailureTestHistoryStatusSchema,
      v.pipe(v.any(), v.description('The status of the virtual interface failover test.')),
    ]),
    maxResults: v.intersect([
      MaxResultSetSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListVirtualInterfaceTestHistoryRequestSchema = v.InferOutput<
  typeof ListVirtualInterfaceTestHistoryRequestSchema
>

export const StartBgpFailoverTestResponseSchema = v.partial(
  v.object({
    virtualInterfaceTest: v.intersect([
      VirtualInterfaceTestHistorySchema,
      v.pipe(v.any(), v.description('Information about the virtual interface failover test.')),
    ]),
  }),
)

export type StartBgpFailoverTestResponseSchema = v.InferOutput<
  typeof StartBgpFailoverTestResponseSchema
>

export const StartBgpFailoverTestRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface you want to test.')),
  ]),
  bgpPeers: v.optional(
    v.intersect([
      BGPPeerIdListSchema,
      v.pipe(v.any(), v.description('The BGP peers to place in the DOWN state.')),
    ]),
  ),
  testDurationInMinutes: v.optional(
    v.intersect([
      TestDurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time in minutes that the virtual interface failover test will last.</p> <p>Maximum value: 4,320 minutes (72 hours).</p> <p>Default: 180 minutes (3 hours).</p>',
        ),
      ),
    ]),
  ),
})

export type StartBgpFailoverTestRequestSchema = v.InferOutput<
  typeof StartBgpFailoverTestRequestSchema
>

export const StopBgpFailoverTestResponseSchema = v.partial(
  v.object({
    virtualInterfaceTest: v.intersect([
      VirtualInterfaceTestHistorySchema,
      v.pipe(v.any(), v.description('Information about the virtual interface failover test.')),
    ]),
  }),
)

export type StopBgpFailoverTestResponseSchema = v.InferOutput<
  typeof StopBgpFailoverTestResponseSchema
>

export const StopBgpFailoverTestRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual interface you no longer want to test.')),
  ]),
})

export type StopBgpFailoverTestRequestSchema = v.InferOutput<
  typeof StopBgpFailoverTestRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags to add.'))]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The tag keys of the tags to remove.')),
  ]),
})

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = v.object({
  connectionId: v.intersect([
    ConnectionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> to retrieve the connection ID.</p>',
      ),
    ),
  ]),
  connectionName: v.optional(
    v.intersect([
      ConnectionNameSchema,
      v.pipe(v.any(), v.description('The name of the connection.')),
    ]),
  ),
  encryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The connection MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateConnectionRequestSchema = v.InferOutput<typeof UpdateConnectionRequestSchema>

export const UpdateDirectConnectGatewayResponseSchema = v.partial(
  v.object({ directConnectGateway: DirectConnectGatewaySchema }),
)

export type UpdateDirectConnectGatewayResponseSchema = v.InferOutput<
  typeof UpdateDirectConnectGatewayResponseSchema
>

export const UpdateDirectConnectGatewayRequestSchema = v.object({
  directConnectGatewayId: v.intersect([
    DirectConnectGatewayIdSchema,
    v.pipe(v.any(), v.description('The ID of the Direct Connect gateway to update.')),
  ]),
  newDirectConnectGatewayName: v.intersect([
    DirectConnectGatewayNameSchema,
    v.pipe(v.any(), v.description('The new name for the Direct Connect gateway.')),
  ]),
})

export type UpdateDirectConnectGatewayRequestSchema = v.InferOutput<
  typeof UpdateDirectConnectGatewayRequestSchema
>

export const UpdateDirectConnectGatewayAssociationResultSchema = v.partial(
  v.object({ directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema }),
)

export type UpdateDirectConnectGatewayAssociationResultSchema = v.InferOutput<
  typeof UpdateDirectConnectGatewayAssociationResultSchema
>

export const UpdateDirectConnectGatewayAssociationRequestSchema = v.partial(
  v.object({
    associationId: v.intersect([
      DirectConnectGatewayAssociationIdSchema,
      v.pipe(v.any(), v.description('The ID of the Direct Connect gateway association.')),
    ]),
    addAllowedPrefixesToDirectConnectGateway: v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon VPC prefixes to advertise to the Direct Connect gateway.'),
      ),
    ]),
    removeAllowedPrefixesToDirectConnectGateway: v.intersect([
      RouteFilterPrefixListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        ),
      ),
    ]),
  }),
)

export type UpdateDirectConnectGatewayAssociationRequestSchema = v.InferOutput<
  typeof UpdateDirectConnectGatewayAssociationRequestSchema
>

export const UpdateLagRequestSchema = v.object({
  lagId: v.intersect([LagIdSchema, v.pipe(v.any(), v.description('The ID of the LAG.'))]),
  lagName: v.optional(
    v.intersect([LagNameSchema, v.pipe(v.any(), v.description('The name of the LAG.'))]),
  ),
  minimumLinks: v.optional(
    v.intersect([
      CountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of physical connections that must be operational for the LAG itself to be operational.',
        ),
      ),
    ]),
  ),
  encryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>Amazon Web Services applies the value to all connections which are part of the LAG.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateLagRequestSchema = v.InferOutput<typeof UpdateLagRequestSchema>

export const UpdateVirtualInterfaceAttributesRequestSchema = v.object({
  virtualInterfaceId: v.intersect([
    VirtualInterfaceIdSchema,
    v.pipe(v.any(), v.description('The ID of the virtual private interface.')),
  ]),
  mtu: v.optional(
    v.intersect([
      MTUSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        ),
      ),
    ]),
  ),
  enableSiteLink: v.optional(
    v.intersect([
      EnableSiteLinkSchema,
      v.pipe(v.any(), v.description('Indicates whether to enable or disable SiteLink.')),
    ]),
  ),
  virtualInterfaceName: v.optional(
    v.intersect([
      VirtualInterfaceNameSchema,
      v.pipe(v.any(), v.description('The name of the virtual private interface.')),
    ]),
  ),
})

export type UpdateVirtualInterfaceAttributesRequestSchema = v.InferOutput<
  typeof UpdateVirtualInterfaceAttributesRequestSchema
>
