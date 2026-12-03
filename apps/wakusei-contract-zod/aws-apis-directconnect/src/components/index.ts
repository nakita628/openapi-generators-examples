import * as z from 'zod'

export const DirectConnectGatewayIdSchema = z.string()

export type DirectConnectGatewayIdSchema = z.infer<typeof DirectConnectGatewayIdSchema>

export const OwnerAccountSchema = z.string()

export type OwnerAccountSchema = z.infer<typeof OwnerAccountSchema>

export const DirectConnectGatewayAssociationStateSchema = z.enum([
  'associating',
  'associated',
  'disassociating',
  'disassociated',
  'updating',
])

export type DirectConnectGatewayAssociationStateSchema = z.infer<
  typeof DirectConnectGatewayAssociationStateSchema
>

export const StateChangeErrorSchema = z.string()

export type StateChangeErrorSchema = z.infer<typeof StateChangeErrorSchema>

export const GatewayIdentifierSchema = z.string()

export type GatewayIdentifierSchema = z.infer<typeof GatewayIdentifierSchema>

export const GatewayTypeSchema = z.enum(['virtualPrivateGateway', 'transitGateway'])

export type GatewayTypeSchema = z.infer<typeof GatewayTypeSchema>

export const RegionSchema = z.string()

export type RegionSchema = z.infer<typeof RegionSchema>

export const AssociatedGatewaySchema = z
  .object({
    id: z
      .intersection(
        GatewayIdentifierSchema,
        z.any().meta({ description: 'The ID of the associated gateway.' }),
      )
      .exactOptional(),
    type: z
      .intersection(
        GatewayTypeSchema,
        z.any().meta({ description: 'The type of associated gateway.' }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the associated virtual private gateway or transit gateway.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Region where the associated gateway is located.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the associated gateway.' })

export type AssociatedGatewaySchema = z.infer<typeof AssociatedGatewaySchema>

export const DirectConnectGatewayAssociationIdSchema = z.string()

export type DirectConnectGatewayAssociationIdSchema = z.infer<
  typeof DirectConnectGatewayAssociationIdSchema
>

export const CIDRSchema = z.string()

export type CIDRSchema = z.infer<typeof CIDRSchema>

export const RouteFilterPrefixSchema = z
  .object({
    cidr: z
      .intersection(
        CIDRSchema,
        z
          .any()
          .meta({
            description:
              'The CIDR block for the advertised route. Separate multiple routes using commas. An IPv6 CIDR must use /64 or shorter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a route filter prefix that a customer can advertise through Border Gateway Protocol (BGP) over a public virtual interface.',
  })

export type RouteFilterPrefixSchema = z.infer<typeof RouteFilterPrefixSchema>

export const RouteFilterPrefixListSchema = z.array(RouteFilterPrefixSchema)

export type RouteFilterPrefixListSchema = z.infer<typeof RouteFilterPrefixListSchema>

export const VirtualGatewayIdSchema = z.string()

export type VirtualGatewayIdSchema = z.infer<typeof VirtualGatewayIdSchema>

export const VirtualGatewayRegionSchema = z.string().meta({ deprecated: true })

export type VirtualGatewayRegionSchema = z.infer<typeof VirtualGatewayRegionSchema>

export const DirectConnectGatewayAssociationSchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the associated gateway.',
          }),
      )
      .exactOptional(),
    associationState: z
      .intersection(
        DirectConnectGatewayAssociationStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the association. The following are the possible values:</p> <ul> <li> <p> <code>associating</code>: The initial state after calling <a>CreateDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>associated</code>: The Direct Connect gateway and virtual private gateway or transit gateway are successfully associated and ready to pass traffic.</p> </li> <li> <p> <code>disassociating</code>: The initial state after calling <a>DeleteDirectConnectGatewayAssociation</a>.</p> </li> <li> <p> <code>disassociated</code>: The virtual private gateway or transit gateway is disassociated from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual private gateway or transit gateway is stopped.</p> </li> <li> <p> <code>updating</code>: The CIDR blocks for the virtual private gateway or transit gateway are currently being updated. This could be new CIDR blocks added or current CIDR blocks removed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
    associatedGateway: z
      .intersection(
        AssociatedGatewaySchema,
        z.any().meta({ description: 'Information about the associated gateway.' }),
      )
      .exactOptional(),
    associationId: z
      .intersection(
        DirectConnectGatewayAssociationIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
      )
      .exactOptional(),
    allowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          }),
      )
      .exactOptional(),
    virtualGatewayRegion: z
      .intersection(
        VirtualGatewayRegionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region where the virtual private gateway is located.',
          }),
      )
      .exactOptional(),
    virtualGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual private gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an association between a Direct Connect gateway and a virtual private gateway or transit gateway.',
  })

export type DirectConnectGatewayAssociationSchema = z.infer<
  typeof DirectConnectGatewayAssociationSchema
>

export const AcceptDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema.exactOptional(),
})

export type AcceptDirectConnectGatewayAssociationProposalResultSchema = z.infer<
  typeof AcceptDirectConnectGatewayAssociationProposalResultSchema
>

export const DirectConnectGatewayAssociationProposalIdSchema = z.string()

export type DirectConnectGatewayAssociationProposalIdSchema = z.infer<
  typeof DirectConnectGatewayAssociationProposalIdSchema
>

export const AcceptDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  proposalId: z.intersection(
    DirectConnectGatewayAssociationProposalIdSchema,
    z.any().meta({ description: 'The ID of the request proposal.' }),
  ),
  associatedGatewayOwnerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private gateway or transit gateway.',
      }),
  ),
  overrideAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Overrides the Amazon VPC prefixes advertised to the Direct Connect gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type AcceptDirectConnectGatewayAssociationProposalRequestSchema = z.infer<
  typeof AcceptDirectConnectGatewayAssociationProposalRequestSchema
>

export const DirectConnectServerExceptionSchema = z.any()

export type DirectConnectServerExceptionSchema = z.infer<typeof DirectConnectServerExceptionSchema>

export const DirectConnectClientExceptionSchema = z.any()

export type DirectConnectClientExceptionSchema = z.infer<typeof DirectConnectClientExceptionSchema>

export const ConnectionIdSchema = z.string()

export type ConnectionIdSchema = z.infer<typeof ConnectionIdSchema>

export const ConnectionNameSchema = z.string()

export type ConnectionNameSchema = z.infer<typeof ConnectionNameSchema>

export const ConnectionStateSchema = z.enum([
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

export type ConnectionStateSchema = z.infer<typeof ConnectionStateSchema>

export const LocationCodeSchema = z.string()

export type LocationCodeSchema = z.infer<typeof LocationCodeSchema>

export const BandwidthSchema = z.string()

export type BandwidthSchema = z.infer<typeof BandwidthSchema>

export const VLANSchema = z.int()

export type VLANSchema = z.infer<typeof VLANSchema>

export const PartnerNameSchema = z.string()

export type PartnerNameSchema = z.infer<typeof PartnerNameSchema>

export const LoaIssueTimeSchema = z.iso.datetime({ offset: true })

export type LoaIssueTimeSchema = z.infer<typeof LoaIssueTimeSchema>

export const LagIdSchema = z.string()

export type LagIdSchema = z.infer<typeof LagIdSchema>

export const AwsDeviceSchema = z.string().meta({ deprecated: true })

export type AwsDeviceSchema = z.infer<typeof AwsDeviceSchema>

export const JumboFrameCapableSchema = z.boolean()

export type JumboFrameCapableSchema = z.infer<typeof JumboFrameCapableSchema>

export const AwsDeviceV2Schema = z.string()

export type AwsDeviceV2Schema = z.infer<typeof AwsDeviceV2Schema>

export const AwsLogicalDeviceIdSchema = z.string()

export type AwsLogicalDeviceIdSchema = z.infer<typeof AwsLogicalDeviceIdSchema>

export const HasLogicalRedundancySchema = z.enum(['unknown', 'yes', 'no'])

export type HasLogicalRedundancySchema = z.infer<typeof HasLogicalRedundancySchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key.' })),
    value: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a tag.' })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1)

export type TagListSchema = z.infer<typeof TagListSchema>

export const ProviderNameSchema = z.string()

export type ProviderNameSchema = z.infer<typeof ProviderNameSchema>

export const MacSecCapableSchema = z.boolean()

export type MacSecCapableSchema = z.infer<typeof MacSecCapableSchema>

export const PortEncryptionStatusSchema = z.string()

export type PortEncryptionStatusSchema = z.infer<typeof PortEncryptionStatusSchema>

export const EncryptionModeSchema = z.string()

export type EncryptionModeSchema = z.infer<typeof EncryptionModeSchema>

export const SecretARNSchema = z.string()

export type SecretARNSchema = z.infer<typeof SecretARNSchema>

export const CknSchema = z.string()

export type CknSchema = z.infer<typeof CknSchema>

export const StateSchema = z.string()

export type StateSchema = z.infer<typeof StateSchema>

export const StartOnDateSchema = z.string()

export type StartOnDateSchema = z.infer<typeof StartOnDateSchema>

export const MacSecKeySchema = z
  .object({
    secretARN: z
      .intersection(
        SecretARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.',
          }),
      )
      .exactOptional(),
    ckn: z
      .intersection(
        CknSchema,
        z
          .any()
          .meta({ description: 'The Connection Key Name (CKN) for the MAC Security secret key.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the MAC Security (MACsec) secret key.</p> <p>The possible values are:</p> <ul> <li> <p> <code>associating</code>: The MAC Security (MACsec) secret key is being validated and not yet associated with the connection or LAG.</p> </li> <li> <p> <code>associated</code>: The MAC Security (MACsec) secret key is validated and associated with the connection or LAG.</p> </li> <li> <p> <code>disassociating</code>: The MAC Security (MACsec) secret key is being disassociated from the connection or LAG</p> </li> <li> <p> <code>disassociated</code>: The MAC Security (MACsec) secret key is no longer associated with the connection or LAG.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    startOn: z
      .intersection(
        StartOnDateSchema,
        z
          .any()
          .meta({
            description:
              'The date that the MAC Security (MACsec) secret key takes effect. The value is displayed in UTC format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the MAC Security (MACsec) secret key.' })

export type MacSecKeySchema = z.infer<typeof MacSecKeySchema>

export const MacSecKeyListSchema = z.array(MacSecKeySchema)

export type MacSecKeyListSchema = z.infer<typeof MacSecKeyListSchema>

export const ConnectionSchema = z
  .object({
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the connection.',
          }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
      .exactOptional(),
    connectionName: z
      .intersection(
        ConnectionNameSchema,
        z.any().meta({ description: 'The name of the connection.' }),
      )
      .exactOptional(),
    connectionState: z
      .intersection(
        ConnectionStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    bandwidth: z
      .intersection(
        BandwidthSchema,
        z.any().meta({ description: 'The bandwidth of the connection.' }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    partnerName: z
      .intersection(
        PartnerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Direct Connect service provider associated with the connection.',
          }),
      )
      .exactOptional(),
    loaIssueTime: z
      .intersection(
        LoaIssueTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint on which the physical connection terminates.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the connection supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the connection.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the service provider associated with the connection.',
          }),
      )
      .exactOptional(),
    macSecCapable: z
      .intersection(
        MacSecCapableSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the connection supports MAC Security (MACsec).',
          }),
      )
      .exactOptional(),
    portEncryptionStatus: z
      .intersection(
        PortEncryptionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The MAC Security (MACsec) port link status of the connection.</p> <p>The valid values are <code>Encryption Up</code>, which means that there is an active Connection Key Name, or <code>Encryption Down</code>.</p>',
          }),
      )
      .exactOptional(),
    encryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The MAC Security (MACsec) connection encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          }),
      )
      .exactOptional(),
    macSecKeys: z
      .intersection(
        MacSecKeyListSchema,
        z
          .any()
          .meta({
            description: 'The MAC Security (MACsec) security keys associated with the connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Direct Connect connection.' })

export type ConnectionSchema = z.infer<typeof ConnectionSchema>

export const InterconnectIdSchema = z.string()

export type InterconnectIdSchema = z.infer<typeof InterconnectIdSchema>

export const AllocateConnectionOnInterconnectRequestSchema = z.object({
  bandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection.',
      }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the provisioned connection.' }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account of the customer for whom the connection will be provisioned.',
      }),
  ),
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the interconnect on which the connection will be provisioned.',
      }),
  ),
  vlan: z.intersection(
    VLANSchema,
    z.any().meta({ description: 'The dedicated VLAN provisioned to the connection.' }),
  ),
})

export type AllocateConnectionOnInterconnectRequestSchema = z.infer<
  typeof AllocateConnectionOnInterconnectRequestSchema
>

export const AllocateHostedConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or LAG.' }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account ID of the customer for the connection.',
      }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the connection. The possible values are 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, 500Mbps, 1Gbps, 2Gbps, 5Gbps, and 10Gbps. Note that only those Direct Connect Partners who have met specific requirements are allowed to create a 1Gbps, 2Gbps, 5Gbps or 10Gbps hosted connection. ',
      }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the hosted connection.' }),
  ),
  vlan: z.intersection(
    VLANSchema,
    z.any().meta({ description: 'The dedicated VLAN provisioned to the hosted connection.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags associated with the connection.' }),
    )
    .exactOptional(),
})

export type AllocateHostedConnectionRequestSchema = z.infer<
  typeof AllocateHostedConnectionRequestSchema
>

export const DuplicateTagKeysExceptionSchema = z.any()

export type DuplicateTagKeysExceptionSchema = z.infer<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const VirtualInterfaceIdSchema = z.string()

export type VirtualInterfaceIdSchema = z.infer<typeof VirtualInterfaceIdSchema>

export const VirtualInterfaceTypeSchema = z.string()

export type VirtualInterfaceTypeSchema = z.infer<typeof VirtualInterfaceTypeSchema>

export const VirtualInterfaceNameSchema = z.string()

export type VirtualInterfaceNameSchema = z.infer<typeof VirtualInterfaceNameSchema>

export const ASNSchema = z.int()

export type ASNSchema = z.infer<typeof ASNSchema>

export const LongAsnSchema = z.int()

export type LongAsnSchema = z.infer<typeof LongAsnSchema>

export const BGPAuthKeySchema = z.string()

export type BGPAuthKeySchema = z.infer<typeof BGPAuthKeySchema>

export const AmazonAddressSchema = z.string()

export type AmazonAddressSchema = z.infer<typeof AmazonAddressSchema>

export const CustomerAddressSchema = z.string()

export type CustomerAddressSchema = z.infer<typeof CustomerAddressSchema>

export const AddressFamilySchema = z.enum(['ipv4', 'ipv6'])

export type AddressFamilySchema = z.infer<typeof AddressFamilySchema>

export const VirtualInterfaceStateSchema = z.enum([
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

export type VirtualInterfaceStateSchema = z.infer<typeof VirtualInterfaceStateSchema>

export const RouterConfigSchema = z.string()

export type RouterConfigSchema = z.infer<typeof RouterConfigSchema>

export const MTUSchema = z.int()

export type MTUSchema = z.infer<typeof MTUSchema>

export const BGPPeerIdSchema = z.string()

export type BGPPeerIdSchema = z.infer<typeof BGPPeerIdSchema>

export const BGPPeerStateSchema = z.enum([
  'verifying',
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type BGPPeerStateSchema = z.infer<typeof BGPPeerStateSchema>

export const BGPStatusSchema = z.enum(['up', 'down', 'unknown'])

export type BGPStatusSchema = z.infer<typeof BGPStatusSchema>

export const BGPPeerSchema = z
  .object({
    bgpPeerId: z
      .intersection(BGPPeerIdSchema, z.any().meta({ description: 'The ID of the BGP peer.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    bgpPeerState: z
      .intersection(
        BGPPeerStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>verifying</code>: The BGP peering addresses or ASN require validation before the BGP peer can be created. This state applies only to public virtual interfaces.</p> </li> <li> <p> <code>pending</code>: The BGP peer is created, and remains in this state until it is ready to be established.</p> </li> <li> <p> <code>available</code>: The BGP peer is ready to be established.</p> </li> <li> <p> <code>deleting</code>: The BGP peer is being deleted.</p> </li> <li> <p> <code>deleted</code>: The BGP peer is deleted and cannot be established.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    bgpStatus: z
      .intersection(
        BGPStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the BGP peer. The following are the possible values:</p> <ul> <li> <p> <code>up</code>: The BGP peer is established. This state does not indicate the state of the routing function. Ensure that you are receiving routes over the BGP session.</p> </li> <li> <p> <code>down</code>: The BGP peer is down.</p> </li> <li> <p> <code>unknown</code>: The BGP peer status is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z.any().meta({ description: 'The Direct Connect endpoint that terminates the BGP peer.' }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a BGP peer.' })

export type BGPPeerSchema = z.infer<typeof BGPPeerSchema>

export const BGPPeerListSchema = z.array(BGPPeerSchema)

export type BGPPeerListSchema = z.infer<typeof BGPPeerListSchema>

export const SiteLinkEnabledSchema = z.boolean()

export type SiteLinkEnabledSchema = z.infer<typeof SiteLinkEnabledSchema>

export const VirtualInterfaceSchema = z
  .object({
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual interface.',
          }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    connectionId: z
      .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
      .exactOptional(),
    virtualInterfaceType: z
      .intersection(
        VirtualInterfaceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of virtual interface. The possible values are <code>private</code> and <code>public</code>.',
          }),
      )
      .exactOptional(),
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    amazonSideAsn: z
      .intersection(
        LongAsnSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system number (ASN) for the Amazon side of the connection.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    virtualInterfaceState: z
      .intersection(
        VirtualInterfaceStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    customerRouterConfig: z
      .intersection(
        RouterConfigSchema,
        z.any().meta({ description: 'The customer router configuration.' }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the virtual private gateway. Applies only to private virtual interfaces.',
          }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    bgpPeers: z
      .intersection(
        BGPPeerListSchema,
        z.any().meta({ description: 'The BGP peers configured on this virtual interface.' }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the virtual interface is located.',
          }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the virtual interface.' }),
      )
      .exactOptional(),
    siteLinkEnabled: z
      .intersection(
        SiteLinkEnabledSchema,
        z.any().meta({ description: 'Indicates whether SiteLink is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a virtual interface.' })

export type VirtualInterfaceSchema = z.infer<typeof VirtualInterfaceSchema>

export const NewPrivateVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the private virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a private virtual interface to be provisioned on a connection.',
  })

export type NewPrivateVirtualInterfaceAllocationSchema = z.infer<
  typeof NewPrivateVirtualInterfaceAllocationSchema
>

export const AllocatePrivateVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the private virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the virtual private interface.',
      }),
  ),
  newPrivateVirtualInterfaceAllocation: z.intersection(
    NewPrivateVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the private virtual interface.' }),
  ),
})

export type AllocatePrivateVirtualInterfaceRequestSchema = z.infer<
  typeof AllocatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the public virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a public virtual interface to be provisioned on a connection.',
  })

export type NewPublicVirtualInterfaceAllocationSchema = z.infer<
  typeof NewPublicVirtualInterfaceAllocationSchema
>

export const AllocatePublicVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the public virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the public virtual interface.',
      }),
  ),
  newPublicVirtualInterfaceAllocation: z.intersection(
    NewPublicVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the public virtual interface.' }),
  ),
})

export type AllocatePublicVirtualInterfaceRequestSchema = z.infer<
  typeof AllocatePublicVirtualInterfaceRequestSchema
>

export const AllocateTransitVirtualInterfaceResultSchema = z.object({
  virtualInterface: VirtualInterfaceSchema.exactOptional(),
})

export type AllocateTransitVirtualInterfaceResultSchema = z.infer<
  typeof AllocateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceAllocationSchema = z
  .object({
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500. ',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the transitive virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a transit virtual interface to be provisioned on a connection.',
  })

export type NewTransitVirtualInterfaceAllocationSchema = z.infer<
  typeof NewTransitVirtualInterfaceAllocationSchema
>

export const AllocateTransitVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the connection on which the transit virtual interface is provisioned.',
      }),
  ),
  ownerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the transit virtual interface.',
      }),
  ),
  newTransitVirtualInterfaceAllocation: z.intersection(
    NewTransitVirtualInterfaceAllocationSchema,
    z.any().meta({ description: 'Information about the transit virtual interface.' }),
  ),
})

export type AllocateTransitVirtualInterfaceRequestSchema = z.infer<
  typeof AllocateTransitVirtualInterfaceRequestSchema
>

export const AssociateConnectionWithLagRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  lagId: z.intersection(
    LagIdSchema,
    z.any().meta({ description: 'The ID of the LAG with which to associate the connection.' }),
  ),
})

export type AssociateConnectionWithLagRequestSchema = z.infer<
  typeof AssociateConnectionWithLagRequestSchema
>

export const AssociateHostedConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the hosted connection.' }),
  ),
  parentConnectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or the LAG.' }),
  ),
})

export type AssociateHostedConnectionRequestSchema = z.infer<
  typeof AssociateHostedConnectionRequestSchema
>

export const AssociateMacSecKeyResponseSchema = z.object({
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
    )
    .exactOptional(),
  macSecKeys: z
    .intersection(
      MacSecKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The MAC Security (MACsec) security keys associated with the dedicated connection.',
        }),
    )
    .exactOptional(),
})

export type AssociateMacSecKeyResponseSchema = z.infer<typeof AssociateMacSecKeyResponseSchema>

export const CakSchema = z.string()

export type CakSchema = z.infer<typeof CakSchema>

export const AssociateMacSecKeyRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
  ),
  secretARN: z
    .intersection(
      SecretARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key to associate with the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve the MAC Security (MACsec) secret key.</p> <p>If you use this request parameter, you do not use the <code>ckn</code> and <code>cak</code> request parameters.</p>',
        }),
    )
    .exactOptional(),
  ckn: z
    .intersection(
      CknSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MAC Security (MACsec) CKN to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>cak</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
    )
    .exactOptional(),
  cak: z
    .intersection(
      CakSchema,
      z
        .any()
        .meta({
          description:
            '<p>The MAC Security (MACsec) CAK to associate with the dedicated connection.</p> <p>You can create the CKN/CAK pair using an industry standard tool.</p> <p> The valid values are 64 hexadecimal characters (0-9, A-E).</p> <p>If you use this request parameter, you must use the <code>ckn</code> request parameter and not use the <code>secretARN</code> request parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type AssociateMacSecKeyRequestSchema = z.infer<typeof AssociateMacSecKeyRequestSchema>

export const AssociateVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the LAG or connection.' }),
  ),
})

export type AssociateVirtualInterfaceRequestSchema = z.infer<
  typeof AssociateVirtualInterfaceRequestSchema
>

export const ConfirmConnectionResponseSchema = z.object({
  connectionState: z
    .intersection(
      ConnectionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the connection. The following are the possible values:</p> <ul> <li> <p> <code>ordering</code>: The initial state of a hosted connection provisioned on an interconnect. The connection stays in the ordering state until the owner of the hosted connection confirms or declines the connection order.</p> </li> <li> <p> <code>requested</code>: The initial state of a standard connection. The connection stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The connection has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up and the connection is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The connection is being deleted.</p> </li> <li> <p> <code>deleted</code>: The connection has been deleted.</p> </li> <li> <p> <code>rejected</code>: A hosted connection in the <code>ordering</code> state enters the <code>rejected</code> state if it is deleted by the customer.</p> </li> <li> <p> <code>unknown</code>: The state of the connection is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmConnectionResponseSchema = z.infer<typeof ConfirmConnectionResponseSchema>

export const ConfirmConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the hosted connection.' }),
  ),
})

export type ConfirmConnectionRequestSchema = z.infer<typeof ConfirmConnectionRequestSchema>

export const StatusSchema = z.string().max(30)

export type StatusSchema = z.infer<typeof StatusSchema>

export const ConfirmCustomerAgreementResponseSchema = z.object({
  status: z
    .intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            ' The status of the customer agreement when the connection was created. This will be either <code>signed</code> or <code>unsigned</code>. ',
        }),
    )
    .exactOptional(),
})

export type ConfirmCustomerAgreementResponseSchema = z.infer<
  typeof ConfirmCustomerAgreementResponseSchema
>

export const AgreementNameSchema = z.string().max(100)

export type AgreementNameSchema = z.infer<typeof AgreementNameSchema>

export const ConfirmCustomerAgreementRequestSchema = z.object({
  agreementName: z
    .intersection(
      AgreementNameSchema,
      z.any().meta({ description: ' The name of the customer agreement. ' }),
    )
    .exactOptional(),
})

export type ConfirmCustomerAgreementRequestSchema = z.infer<
  typeof ConfirmCustomerAgreementRequestSchema
>

export const ConfirmPrivateVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmPrivateVirtualInterfaceResponseSchema = z.infer<
  typeof ConfirmPrivateVirtualInterfaceResponseSchema
>

export const ConfirmPrivateVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type ConfirmPrivateVirtualInterfaceRequestSchema = z.infer<
  typeof ConfirmPrivateVirtualInterfaceRequestSchema
>

export const ConfirmPublicVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmPublicVirtualInterfaceResponseSchema = z.infer<
  typeof ConfirmPublicVirtualInterfaceResponseSchema
>

export const ConfirmPublicVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
})

export type ConfirmPublicVirtualInterfaceRequestSchema = z.infer<
  typeof ConfirmPublicVirtualInterfaceRequestSchema
>

export const ConfirmTransitVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ConfirmTransitVirtualInterfaceResponseSchema = z.infer<
  typeof ConfirmTransitVirtualInterfaceResponseSchema
>

export const ConfirmTransitVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
})

export type ConfirmTransitVirtualInterfaceRequestSchema = z.infer<
  typeof ConfirmTransitVirtualInterfaceRequestSchema
>

export const CreateBGPPeerResponseSchema = z.object({
  virtualInterface: z
    .intersection(VirtualInterfaceSchema, z.any().meta({ description: 'The virtual interface.' }))
    .exactOptional(),
})

export type CreateBGPPeerResponseSchema = z.infer<typeof CreateBGPPeerResponseSchema>

export const NewBGPPeerSchema = z
  .object({
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a new BGP peer.' })

export type NewBGPPeerSchema = z.infer<typeof NewBGPPeerSchema>

export const CreateBGPPeerRequestSchema = z.object({
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  newBGPPeer: z
    .intersection(
      NewBGPPeerSchema,
      z.any().meta({ description: 'Information about the BGP peer.' }),
    )
    .exactOptional(),
})

export type CreateBGPPeerRequestSchema = z.infer<typeof CreateBGPPeerRequestSchema>

export const RequestMACSecSchema = z.boolean()

export type RequestMACSecSchema = z.infer<typeof RequestMACSecSchema>

export const CreateConnectionRequestSchema = z.object({
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location of the connection.' }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z.any().meta({ description: 'The bandwidth of the connection.' }),
  ),
  connectionName: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection.' }),
  ),
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the lag.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service provider associated with the requested connection.',
        }),
    )
    .exactOptional(),
  requestMACSec: z
    .intersection(
      RequestMACSecSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether you want the connection to support MAC Security (MACsec).</p> <p>MAC Security (MACsec) is only available on dedicated connections. For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateConnectionRequestSchema = z.infer<typeof CreateConnectionRequestSchema>

export const DirectConnectGatewayNameSchema = z.string()

export type DirectConnectGatewayNameSchema = z.infer<typeof DirectConnectGatewayNameSchema>

export const DirectConnectGatewayStateSchema = z.enum([
  'pending',
  'available',
  'deleting',
  'deleted',
])

export type DirectConnectGatewayStateSchema = z.infer<typeof DirectConnectGatewayStateSchema>

export const DirectConnectGatewaySchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayName: z
      .intersection(
        DirectConnectGatewayNameSchema,
        z.any().meta({ description: 'The name of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    amazonSideAsn: z
      .intersection(
        LongAsnSchema,
        z
          .any()
          .meta({
            description:
              'The autonomous system number (ASN) for the Amazon side of the connection.',
          }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    directConnectGatewayState: z
      .intersection(
        DirectConnectGatewayStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the Direct Connect gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: The initial state after calling <a>CreateDirectConnectGateway</a>.</p> </li> <li> <p> <code>available</code>: The Direct Connect gateway is ready for use.</p> </li> <li> <p> <code>deleting</code>: The initial state after calling <a>DeleteDirectConnectGateway</a>.</p> </li> <li> <p> <code>deleted</code>: The Direct Connect gateway is deleted and cannot pass traffic.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a Direct Connect gateway, which enables you to connect virtual interfaces and virtual private gateway or transit gateways.',
  })

export type DirectConnectGatewaySchema = z.infer<typeof DirectConnectGatewaySchema>

export const CreateDirectConnectGatewayResultSchema = z.object({
  directConnectGateway: z
    .intersection(
      DirectConnectGatewaySchema,
      z.any().meta({ description: 'The Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayResultSchema = z.infer<
  typeof CreateDirectConnectGatewayResultSchema
>

export const CreateDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayName: z.intersection(
    DirectConnectGatewayNameSchema,
    z.any().meta({ description: 'The name of the Direct Connect gateway.' }),
  ),
  amazonSideAsn: z
    .intersection(
      LongAsnSchema,
      z
        .any()
        .meta({
          description:
            'The autonomous system number (ASN) for Border Gateway Protocol (BGP) to be configured on the Amazon side of the connection. The ASN must be in the private range of 64,512 to 65,534 or 4,200,000,000 to 4,294,967,294. The default is 64512.',
        }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayRequestSchema = z.infer<
  typeof CreateDirectConnectGatewayRequestSchema
>

export const CreateDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: z
    .intersection(
      DirectConnectGatewayAssociationSchema,
      z.any().meta({ description: 'The association to be created.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationResultSchema = z.infer<
  typeof CreateDirectConnectGatewayAssociationResultSchema
>

export const GatewayIdToAssociateSchema = z.string()

export type GatewayIdToAssociateSchema = z.infer<typeof GatewayIdToAssociateSchema>

export const CreateDirectConnectGatewayAssociationRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  gatewayId: z
    .intersection(
      GatewayIdToAssociateSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
    )
    .exactOptional(),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon VPC prefixes to advertise to the Direct Connect gateway</p> <p>This parameter is required when you create an association to a transit gateway.</p> <p>For information about how to set the prefixes, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/multi-account-associate-vgw.html#allowed-prefixes">Allowed Prefixes</a> in the <i>Direct Connect User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationRequestSchema = z.infer<
  typeof CreateDirectConnectGatewayAssociationRequestSchema
>

export const DirectConnectGatewayAssociationProposalStateSchema = z.enum([
  'requested',
  'accepted',
  'deleted',
])

export type DirectConnectGatewayAssociationProposalStateSchema = z.infer<
  typeof DirectConnectGatewayAssociationProposalStateSchema
>

export const DirectConnectGatewayAssociationProposalSchema = z
  .object({
    proposalId: z
      .intersection(
        DirectConnectGatewayAssociationProposalIdSchema,
        z.any().meta({ description: 'The ID of the association proposal.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    proposalState: z
      .intersection(
        DirectConnectGatewayAssociationProposalStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the proposal. The following are possible values:</p> <ul> <li> <p> <code>accepted</code>: The proposal has been accepted. The Direct Connect gateway association is available to use in this state.</p> </li> <li> <p> <code>deleted</code>: The proposal has been deleted by the owner that made the proposal. The Direct Connect gateway association cannot be used in this state.</p> </li> <li> <p> <code>requested</code>: The proposal has been requested. The Direct Connect gateway association cannot be used in this state.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    associatedGateway: z
      .intersection(
        AssociatedGatewaySchema,
        z.any().meta({ description: 'Information about the associated gateway.' }),
      )
      .exactOptional(),
    existingAllowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The existing Amazon VPC prefixes advertised to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
    requestedAllowedPrefixesToDirectConnectGateway: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the proposal request to attach a virtual private gateway to a Direct Connect gateway. ',
  })

export type DirectConnectGatewayAssociationProposalSchema = z.infer<
  typeof DirectConnectGatewayAssociationProposalSchema
>

export const CreateDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociationProposal: z
    .intersection(
      DirectConnectGatewayAssociationProposalSchema,
      z.any().meta({ description: 'Information about the Direct Connect gateway proposal.' }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationProposalResultSchema = z.infer<
  typeof CreateDirectConnectGatewayAssociationProposalResultSchema
>

export const CreateDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
  directConnectGatewayOwnerAccount: z.intersection(
    OwnerAccountSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the Amazon Web Services account that owns the Direct Connect gateway.',
      }),
  ),
  gatewayId: z.intersection(
    GatewayIdToAssociateSchema,
    z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
  ),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
  removeAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
})

export type CreateDirectConnectGatewayAssociationProposalRequestSchema = z.infer<
  typeof CreateDirectConnectGatewayAssociationProposalRequestSchema
>

export const InterconnectNameSchema = z.string()

export type InterconnectNameSchema = z.infer<typeof InterconnectNameSchema>

export const InterconnectStateSchema = z.enum([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type InterconnectStateSchema = z.infer<typeof InterconnectStateSchema>

export const InterconnectSchema = z
  .object({
    interconnectId: z
      .intersection(
        InterconnectIdSchema,
        z.any().meta({ description: 'The ID of the interconnect.' }),
      )
      .exactOptional(),
    interconnectName: z
      .intersection(
        InterconnectNameSchema,
        z.any().meta({ description: 'The name of the interconnect.' }),
      )
      .exactOptional(),
    interconnectState: z
      .intersection(
        InterconnectStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationCodeSchema,
        z.any().meta({ description: 'The location of the connection.' }),
      )
      .exactOptional(),
    bandwidth: z
      .intersection(
        BandwidthSchema,
        z.any().meta({ description: 'The bandwidth of the connection.' }),
      )
      .exactOptional(),
    loaIssueTime: z
      .intersection(
        LoaIssueTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time of the most recent call to <a>DescribeLoa</a> for this connection.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint on which the physical connection terminates.',
          }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z
          .any()
          .meta({
            description: 'The Direct Connect endpoint that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the interconnect supports a secondary BGP in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the interconnect.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the service provider associated with the interconnect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an interconnect.' })

export type InterconnectSchema = z.infer<typeof InterconnectSchema>

export const CreateInterconnectRequestSchema = z.object({
  interconnectName: z.intersection(
    InterconnectNameSchema,
    z.any().meta({ description: 'The name of the interconnect.' }),
  ),
  bandwidth: z.intersection(
    BandwidthSchema,
    z.any().meta({ description: 'The port bandwidth, in Gbps. The possible values are 1 and 10.' }),
  ),
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location of the interconnect.' }),
  ),
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the interconnect.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the service provider associated with the interconnect.',
        }),
    )
    .exactOptional(),
})

export type CreateInterconnectRequestSchema = z.infer<typeof CreateInterconnectRequestSchema>

export const CountSchema = z.int()

export type CountSchema = z.infer<typeof CountSchema>

export const LagNameSchema = z.string()

export type LagNameSchema = z.infer<typeof LagNameSchema>

export const LagStateSchema = z.enum([
  'requested',
  'pending',
  'available',
  'down',
  'deleting',
  'deleted',
  'unknown',
])

export type LagStateSchema = z.infer<typeof LagStateSchema>

export const ConnectionListSchema = z.array(ConnectionSchema)

export type ConnectionListSchema = z.infer<typeof ConnectionListSchema>

export const BooleanFlagSchema = z.boolean()

export type BooleanFlagSchema = z.infer<typeof BooleanFlagSchema>

export const LagSchema = z
  .object({
    connectionsBandwidth: z
      .intersection(
        BandwidthSchema,
        z
          .any()
          .meta({
            description:
              'The individual bandwidth of the physical connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
          }),
      )
      .exactOptional(),
    numberOfConnections: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of physical dedicated connections bundled by the LAG, up to a maximum of 10.',
          }),
      )
      .exactOptional(),
    lagId: z
      .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services account that owns the LAG.' }),
      )
      .exactOptional(),
    lagName: z
      .intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' }))
      .exactOptional(),
    lagState: z
      .intersection(
        LagStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the LAG. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of a LAG. The LAG stays in the requested state until the Letter of Authorization (LOA) is available.</p> </li> <li> <p> <code>pending</code>: The LAG has been approved and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is established and the LAG is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The LAG is being deleted.</p> </li> <li> <p> <code>deleted</code>: The LAG is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the LAG is not available.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(LocationCodeSchema, z.any().meta({ description: 'The location of the LAG.' }))
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region where the connection is located.' }),
      )
      .exactOptional(),
    minimumLinks: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of physical dedicated connections that must be operational for the LAG itself to be operational.',
          }),
      )
      .exactOptional(),
    awsDevice: z
      .intersection(
        AwsDeviceSchema,
        z.any().meta({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      )
      .exactOptional(),
    awsDeviceV2: z
      .intersection(
        AwsDeviceV2Schema,
        z.any().meta({ description: 'The Direct Connect endpoint that hosts the LAG.' }),
      )
      .exactOptional(),
    awsLogicalDeviceId: z
      .intersection(
        AwsLogicalDeviceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Direct Connect endpoint that terminates the logical connection. This device might be different than the device that terminates the physical connection.',
          }),
      )
      .exactOptional(),
    connections: z
      .intersection(
        ConnectionListSchema,
        z.any().meta({ description: 'The connections bundled by the LAG.' }),
      )
      .exactOptional(),
    allowsHostedConnections: z
      .intersection(
        BooleanFlagSchema,
        z.any().meta({ description: 'Indicates whether the LAG can host other connections.' }),
      )
      .exactOptional(),
    jumboFrameCapable: z
      .intersection(
        JumboFrameCapableSchema,
        z.any().meta({ description: 'Indicates whether jumbo frames (9001 MTU) are supported.' }),
      )
      .exactOptional(),
    hasLogicalRedundancy: z
      .intersection(
        HasLogicalRedundancySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the LAG supports a secondary BGP peer in the same address family (IPv4/IPv6).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the LAG.' }),
      )
      .exactOptional(),
    providerName: z
      .intersection(
        ProviderNameSchema,
        z.any().meta({ description: 'The name of the service provider associated with the LAG.' }),
      )
      .exactOptional(),
    macSecCapable: z
      .intersection(
        MacSecCapableSchema,
        z.any().meta({ description: 'Indicates whether the LAG supports MAC Security (MACsec).' }),
      )
      .exactOptional(),
    encryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
          }),
      )
      .exactOptional(),
    macSecKeys: z
      .intersection(
        MacSecKeyListSchema,
        z
          .any()
          .meta({
            description: 'The MAC Security (MACsec) security keys associated with the LAG.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a link aggregation group (LAG).' })

export type LagSchema = z.infer<typeof LagSchema>

export const CreateLagRequestSchema = z.object({
  numberOfConnections: z.intersection(
    CountSchema,
    z
      .any()
      .meta({
        description:
          'The number of physical dedicated connections initially provisioned and bundled by the LAG.',
      }),
  ),
  location: z.intersection(
    LocationCodeSchema,
    z.any().meta({ description: 'The location for the LAG.' }),
  ),
  connectionsBandwidth: z.intersection(
    BandwidthSchema,
    z
      .any()
      .meta({
        description:
          'The bandwidth of the individual physical dedicated connections bundled by the LAG. The possible values are 1Gbps and 10Gbps. ',
      }),
  ),
  lagName: z.intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' })),
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({ description: 'The ID of an existing dedicated connection to migrate to the LAG.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the LAG.' }),
    )
    .exactOptional(),
  childConnectionTags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags to associate with the automtically created LAGs.' }),
    )
    .exactOptional(),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z.any().meta({ description: 'The name of the service provider associated with the LAG.' }),
    )
    .exactOptional(),
  requestMACSec: z
    .intersection(
      RequestMACSecSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether the connection will support MAC Security (MACsec).</p> <note> <p>All connections in the LAG must be capable of supporting MAC Security (MACsec). For information about MAC Security (MACsec) prerequisties, see <a href="https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-mac-sec-getting-started.html#mac-sec-prerequisites">MACsec prerequisties</a> in the <i>Direct Connect User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateLagRequestSchema = z.infer<typeof CreateLagRequestSchema>

export const EnableSiteLinkSchema = z.boolean()

export type EnableSiteLinkSchema = z.infer<typeof EnableSiteLinkSchema>

export const NewPrivateVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z.any().meta({ description: 'The ID of the virtual private gateway.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the private virtual interface.' }),
      )
      .exactOptional(),
    enableSiteLink: z
      .intersection(
        EnableSiteLinkSchema,
        z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a private virtual interface.' })

export type NewPrivateVirtualInterfaceSchema = z.infer<typeof NewPrivateVirtualInterfaceSchema>

export const CreatePrivateVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newPrivateVirtualInterface: z.intersection(
    NewPrivateVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the private virtual interface.' }),
  ),
})

export type CreatePrivateVirtualInterfaceRequestSchema = z.infer<
  typeof CreatePrivateVirtualInterfaceRequestSchema
>

export const NewPublicVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z.intersection(
      VirtualInterfaceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
        }),
    ),
    vlan: z.intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' })),
    asn: z.intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
        }),
    ),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    routeFilterPrefixes: z
      .intersection(
        RouteFilterPrefixListSchema,
        z
          .any()
          .meta({
            description:
              'The routes to be advertised to the Amazon Web Services network in this Region. Applies to public virtual interfaces.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the public virtual interface.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a public virtual interface.' })

export type NewPublicVirtualInterfaceSchema = z.infer<typeof NewPublicVirtualInterfaceSchema>

export const CreatePublicVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newPublicVirtualInterface: z.intersection(
    NewPublicVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the public virtual interface.' }),
  ),
})

export type CreatePublicVirtualInterfaceRequestSchema = z.infer<
  typeof CreatePublicVirtualInterfaceRequestSchema
>

export const CreateTransitVirtualInterfaceResultSchema = z.object({
  virtualInterface: VirtualInterfaceSchema.exactOptional(),
})

export type CreateTransitVirtualInterfaceResultSchema = z.infer<
  typeof CreateTransitVirtualInterfaceResultSchema
>

export const NewTransitVirtualInterfaceSchema = z
  .object({
    virtualInterfaceName: z
      .intersection(
        VirtualInterfaceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the virtual interface assigned by the customer network. The name has a maximum of 100 characters. The following are valid characters: a-z, 0-9 and a hyphen (-).',
          }),
      )
      .exactOptional(),
    vlan: z
      .intersection(VLANSchema, z.any().meta({ description: 'The ID of the VLAN.' }))
      .exactOptional(),
    asn: z
      .intersection(
        ASNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.</p> <p>The valid values are 1-2147483647.</p>',
          }),
      )
      .exactOptional(),
    mtu: z
      .intersection(
        MTUSchema,
        z
          .any()
          .meta({
            description:
              'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
          }),
      )
      .exactOptional(),
    authKey: z
      .intersection(
        BGPAuthKeySchema,
        z
          .any()
          .meta({
            description:
              'The authentication key for BGP configuration. This string has a minimum length of 6 characters and and a maximun lenth of 80 characters.',
          }),
      )
      .exactOptional(),
    amazonAddress: z
      .intersection(
        AmazonAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the Amazon interface.' }),
      )
      .exactOptional(),
    customerAddress: z
      .intersection(
        CustomerAddressSchema,
        z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
      )
      .exactOptional(),
    addressFamily: z
      .intersection(
        AddressFamilySchema,
        z.any().meta({ description: 'The address family for the BGP peer.' }),
      )
      .exactOptional(),
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the transitive virtual interface.' }),
      )
      .exactOptional(),
    enableSiteLink: z
      .intersection(
        EnableSiteLinkSchema,
        z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a transit virtual interface.' })

export type NewTransitVirtualInterfaceSchema = z.infer<typeof NewTransitVirtualInterfaceSchema>

export const CreateTransitVirtualInterfaceRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  newTransitVirtualInterface: z.intersection(
    NewTransitVirtualInterfaceSchema,
    z.any().meta({ description: 'Information about the transit virtual interface.' }),
  ),
})

export type CreateTransitVirtualInterfaceRequestSchema = z.infer<
  typeof CreateTransitVirtualInterfaceRequestSchema
>

export const DeleteBGPPeerResponseSchema = z.object({
  virtualInterface: z
    .intersection(VirtualInterfaceSchema, z.any().meta({ description: 'The virtual interface.' }))
    .exactOptional(),
})

export type DeleteBGPPeerResponseSchema = z.infer<typeof DeleteBGPPeerResponseSchema>

export const DeleteBGPPeerRequestSchema = z.object({
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  asn: z
    .intersection(
      ASNSchema,
      z
        .any()
        .meta({
          description:
            'The autonomous system (AS) number for Border Gateway Protocol (BGP) configuration.',
        }),
    )
    .exactOptional(),
  customerAddress: z
    .intersection(
      CustomerAddressSchema,
      z.any().meta({ description: 'The IP address assigned to the customer interface.' }),
    )
    .exactOptional(),
  bgpPeerId: z
    .intersection(BGPPeerIdSchema, z.any().meta({ description: 'The ID of the BGP peer.' }))
    .exactOptional(),
})

export type DeleteBGPPeerRequestSchema = z.infer<typeof DeleteBGPPeerRequestSchema>

export const DeleteConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
})

export type DeleteConnectionRequestSchema = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteDirectConnectGatewayResultSchema = z.object({
  directConnectGateway: z
    .intersection(
      DirectConnectGatewaySchema,
      z.any().meta({ description: 'The Direct Connect gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayResultSchema = z.infer<
  typeof DeleteDirectConnectGatewayResultSchema
>

export const DeleteDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
  ),
})

export type DeleteDirectConnectGatewayRequestSchema = z.infer<
  typeof DeleteDirectConnectGatewayRequestSchema
>

export const DeleteDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: z
    .intersection(
      DirectConnectGatewayAssociationSchema,
      z.any().meta({ description: 'Information about the deleted association.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationResultSchema = z.infer<
  typeof DeleteDirectConnectGatewayAssociationResultSchema
>

export const DeleteDirectConnectGatewayAssociationRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationRequestSchema = z.infer<
  typeof DeleteDirectConnectGatewayAssociationRequestSchema
>

export const DeleteDirectConnectGatewayAssociationProposalResultSchema = z.object({
  directConnectGatewayAssociationProposal: z
    .intersection(
      DirectConnectGatewayAssociationProposalSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
})

export type DeleteDirectConnectGatewayAssociationProposalResultSchema = z.infer<
  typeof DeleteDirectConnectGatewayAssociationProposalResultSchema
>

export const DeleteDirectConnectGatewayAssociationProposalRequestSchema = z.object({
  proposalId: z.intersection(
    DirectConnectGatewayAssociationProposalIdSchema,
    z.any().meta({ description: 'The ID of the proposal.' }),
  ),
})

export type DeleteDirectConnectGatewayAssociationProposalRequestSchema = z.infer<
  typeof DeleteDirectConnectGatewayAssociationProposalRequestSchema
>

export const DeleteInterconnectResponseSchema = z.object({
  interconnectState: z
    .intersection(
      InterconnectStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the interconnect. The following are the possible values:</p> <ul> <li> <p> <code>requested</code>: The initial state of an interconnect. The interconnect stays in the requested state until the Letter of Authorization (LOA) is sent to the customer.</p> </li> <li> <p> <code>pending</code>: The interconnect is approved, and is being initialized.</p> </li> <li> <p> <code>available</code>: The network link is up, and the interconnect is ready for use.</p> </li> <li> <p> <code>down</code>: The network link is down.</p> </li> <li> <p> <code>deleting</code>: The interconnect is being deleted.</p> </li> <li> <p> <code>deleted</code>: The interconnect is deleted.</p> </li> <li> <p> <code>unknown</code>: The state of the interconnect is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteInterconnectResponseSchema = z.infer<typeof DeleteInterconnectResponseSchema>

export const DeleteInterconnectRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
})

export type DeleteInterconnectRequestSchema = z.infer<typeof DeleteInterconnectRequestSchema>

export const DeleteLagRequestSchema = z.object({
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
})

export type DeleteLagRequestSchema = z.infer<typeof DeleteLagRequestSchema>

export const DeleteVirtualInterfaceResponseSchema = z.object({
  virtualInterfaceState: z
    .intersection(
      VirtualInterfaceStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the virtual interface. The following are the possible values:</p> <ul> <li> <p> <code>confirming</code>: The creation of the virtual interface is pending confirmation from the virtual interface owner. If the owner of the virtual interface is different from the owner of the connection on which it is provisioned, then the virtual interface will remain in this state until it is confirmed by the virtual interface owner.</p> </li> <li> <p> <code>verifying</code>: This state only applies to public virtual interfaces. Each public virtual interface needs validation before the virtual interface can be created.</p> </li> <li> <p> <code>pending</code>: A virtual interface is in this state from the time that it is created until the virtual interface is ready to forward traffic.</p> </li> <li> <p> <code>available</code>: A virtual interface that is able to forward traffic.</p> </li> <li> <p> <code>down</code>: A virtual interface that is BGP down.</p> </li> <li> <p> <code>deleting</code>: A virtual interface is in this state immediately after calling <a>DeleteVirtualInterface</a> until it can no longer forward traffic.</p> </li> <li> <p> <code>deleted</code>: A virtual interface that cannot forward traffic.</p> </li> <li> <p> <code>rejected</code>: The virtual interface owner has declined creation of the virtual interface. If a virtual interface in the <code>Confirming</code> state is deleted by the virtual interface owner, the virtual interface enters the <code>Rejected</code> state.</p> </li> <li> <p> <code>unknown</code>: The state of the virtual interface is not available.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteVirtualInterfaceResponseSchema = z.infer<
  typeof DeleteVirtualInterfaceResponseSchema
>

export const DeleteVirtualInterfaceRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface.' }),
  ),
})

export type DeleteVirtualInterfaceRequestSchema = z.infer<
  typeof DeleteVirtualInterfaceRequestSchema
>

export const LoaContentSchema = z.string()

export type LoaContentSchema = z.infer<typeof LoaContentSchema>

export const LoaContentTypeSchema = z.literal('application/pdf')

export type LoaContentTypeSchema = z.infer<typeof LoaContentTypeSchema>

export const LoaSchema = z
  .object({
    loaContent: z
      .intersection(
        LoaContentSchema,
        z.any().meta({ description: 'The binary contents of the LOA-CFA document.' }),
      )
      .exactOptional(),
    loaContentType: z
      .intersection(
        LoaContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a Letter of Authorization - Connecting Facility Assignment (LOA-CFA) for a connection.',
  })

export type LoaSchema = z.infer<typeof LoaSchema>

export const DescribeConnectionLoaResponseSchema = z.object({
  loa: z
    .intersection(
      LoaSchema,
      z
        .any()
        .meta({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionLoaResponseSchema = z.infer<
  typeof DescribeConnectionLoaResponseSchema
>

export const DescribeConnectionLoaRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the APN partner or service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionLoaRequestSchema = z.infer<typeof DescribeConnectionLoaRequestSchema>

export const ConnectionsSchema = z.object({
  connections: z
    .intersection(ConnectionListSchema, z.any().meta({ description: 'The connections.' }))
    .exactOptional(),
})

export type ConnectionsSchema = z.infer<typeof ConnectionsSchema>

export const DescribeConnectionsRequestSchema = z.object({
  connectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
    .exactOptional(),
})

export type DescribeConnectionsRequestSchema = z.infer<typeof DescribeConnectionsRequestSchema>

export const DescribeConnectionsOnInterconnectRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
})

export type DescribeConnectionsOnInterconnectRequestSchema = z.infer<
  typeof DescribeConnectionsOnInterconnectRequestSchema
>

export const CustomerAgreementSchema = z
  .object({
    agreementName: z
      .intersection(
        AgreementNameSchema,
        z.any().meta({ description: 'The name of the agreement.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the customer agreement. This will be either <code>signed</code> or <code>unsigned</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name and status of a customer agreement. ' })

export type CustomerAgreementSchema = z.infer<typeof CustomerAgreementSchema>

export const AgreementListSchema = z.array(CustomerAgreementSchema)

export type AgreementListSchema = z.infer<typeof AgreementListSchema>

export const NniPartnerTypeSchema = z.enum(['v1', 'v2', 'nonPartner'])

export type NniPartnerTypeSchema = z.infer<typeof NniPartnerTypeSchema>

export const DescribeCustomerMetadataResponseSchema = z.object({
  agreements: z
    .intersection(
      AgreementListSchema,
      z.any().meta({ description: 'The list of customer agreements.' }),
    )
    .exactOptional(),
  nniPartnerType: z
    .intersection(
      NniPartnerTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of network-to-network interface (NNI) partner. The partner type will be one of the following:</p> <ul> <li> <p>V1: This partner can only allocate 50Mbps, 100Mbps, 200Mbps, 300Mbps, 400Mbps, or 500Mbps subgigabit connections.</p> </li> <li> <p>V2: This partner can only allocate 1GB, 2GB, 5GB, or 10GB hosted connections.</p> </li> <li> <p>nonPartner: The customer is not a partner.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeCustomerMetadataResponseSchema = z.infer<
  typeof DescribeCustomerMetadataResponseSchema
>

export const DirectConnectGatewayAssociationProposalListSchema = z.array(
  DirectConnectGatewayAssociationProposalSchema,
)

export type DirectConnectGatewayAssociationProposalListSchema = z.infer<
  typeof DirectConnectGatewayAssociationProposalListSchema
>

export const PaginationTokenSchema = z.string()

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const DescribeDirectConnectGatewayAssociationProposalsResultSchema = z.object({
  directConnectGatewayAssociationProposals: z
    .intersection(
      DirectConnectGatewayAssociationProposalListSchema,
      z.any().meta({ description: 'Describes the Direct Connect gateway association proposals.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationProposalsResultSchema = z.infer<
  typeof DescribeDirectConnectGatewayAssociationProposalsResultSchema
>

export const AssociatedGatewayIdSchema = z.string()

export type AssociatedGatewayIdSchema = z.infer<typeof AssociatedGatewayIdSchema>

export const MaxResultSetSizeSchema = z.int()

export type MaxResultSetSizeSchema = z.infer<typeof MaxResultSetSizeSchema>

export const DescribeDirectConnectGatewayAssociationProposalsRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  proposalId: z
    .intersection(
      DirectConnectGatewayAssociationProposalIdSchema,
      z.any().meta({ description: 'The ID of the proposal.' }),
    )
    .exactOptional(),
  associatedGatewayId: z
    .intersection(
      AssociatedGatewayIdSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationProposalsRequestSchema = z.infer<
  typeof DescribeDirectConnectGatewayAssociationProposalsRequestSchema
>

export const DirectConnectGatewayAssociationListSchema = z.array(
  DirectConnectGatewayAssociationSchema,
)

export type DirectConnectGatewayAssociationListSchema = z.infer<
  typeof DirectConnectGatewayAssociationListSchema
>

export const DescribeDirectConnectGatewayAssociationsResultSchema = z.object({
  directConnectGatewayAssociations: z
    .intersection(
      DirectConnectGatewayAssociationListSchema,
      z.any().meta({ description: 'Information about the associations.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationsResultSchema = z.infer<
  typeof DescribeDirectConnectGatewayAssociationsResultSchema
>

export const DescribeDirectConnectGatewayAssociationsRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  associatedGatewayId: z
    .intersection(
      AssociatedGatewayIdSchema,
      z.any().meta({ description: 'The ID of the associated gateway.' }),
    )
    .exactOptional(),
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
  virtualGatewayId: z
    .intersection(
      VirtualGatewayIdSchema,
      z.any().meta({ description: 'The ID of the virtual private gateway or transit gateway.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAssociationsRequestSchema = z.infer<
  typeof DescribeDirectConnectGatewayAssociationsRequestSchema
>

export const VirtualInterfaceRegionSchema = z.string()

export type VirtualInterfaceRegionSchema = z.infer<typeof VirtualInterfaceRegionSchema>

export const DirectConnectGatewayAttachmentStateSchema = z.enum([
  'attaching',
  'attached',
  'detaching',
  'detached',
])

export type DirectConnectGatewayAttachmentStateSchema = z.infer<
  typeof DirectConnectGatewayAttachmentStateSchema
>

export const DirectConnectGatewayAttachmentTypeSchema = z.enum([
  'TransitVirtualInterface',
  'PrivateVirtualInterface',
])

export type DirectConnectGatewayAttachmentTypeSchema = z.infer<
  typeof DirectConnectGatewayAttachmentTypeSchema
>

export const DirectConnectGatewayAttachmentSchema = z
  .object({
    directConnectGatewayId: z
      .intersection(
        DirectConnectGatewayIdSchema,
        z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface.' }),
      )
      .exactOptional(),
    virtualInterfaceRegion: z
      .intersection(
        VirtualInterfaceRegionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the virtual interface is located.',
          }),
      )
      .exactOptional(),
    virtualInterfaceOwnerAccount: z
      .intersection(
        OwnerAccountSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account that owns the virtual interface.',
          }),
      )
      .exactOptional(),
    attachmentState: z
      .intersection(
        DirectConnectGatewayAttachmentStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the attachment. The following are the possible values:</p> <ul> <li> <p> <code>attaching</code>: The initial state after a virtual interface is created using the Direct Connect gateway.</p> </li> <li> <p> <code>attached</code>: The Direct Connect gateway and virtual interface are attached and ready to pass traffic.</p> </li> <li> <p> <code>detaching</code>: The initial state after calling <a>DeleteVirtualInterface</a>.</p> </li> <li> <p> <code>detached</code>: The virtual interface is detached from the Direct Connect gateway. Traffic flow between the Direct Connect gateway and virtual interface is stopped.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    attachmentType: z
      .intersection(
        DirectConnectGatewayAttachmentTypeSchema,
        z.any().meta({ description: 'The type of attachment.' }),
      )
      .exactOptional(),
    stateChangeError: z
      .intersection(
        StateChangeErrorSchema,
        z
          .any()
          .meta({ description: 'The error message if the state of an object failed to advance.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an attachment between a Direct Connect gateway and a virtual interface.',
  })

export type DirectConnectGatewayAttachmentSchema = z.infer<
  typeof DirectConnectGatewayAttachmentSchema
>

export const DirectConnectGatewayAttachmentListSchema = z.array(
  DirectConnectGatewayAttachmentSchema,
)

export type DirectConnectGatewayAttachmentListSchema = z.infer<
  typeof DirectConnectGatewayAttachmentListSchema
>

export const DescribeDirectConnectGatewayAttachmentsResultSchema = z.object({
  directConnectGatewayAttachments: z
    .intersection(
      DirectConnectGatewayAttachmentListSchema,
      z.any().meta({ description: 'The attachments.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAttachmentsResultSchema = z.infer<
  typeof DescribeDirectConnectGatewayAttachmentsResultSchema
>

export const DescribeDirectConnectGatewayAttachmentsRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewayAttachmentsRequestSchema = z.infer<
  typeof DescribeDirectConnectGatewayAttachmentsRequestSchema
>

export const DirectConnectGatewayListSchema = z.array(DirectConnectGatewaySchema)

export type DirectConnectGatewayListSchema = z.infer<typeof DirectConnectGatewayListSchema>

export const DescribeDirectConnectGatewaysResultSchema = z.object({
  directConnectGateways: z
    .intersection(
      DirectConnectGatewayListSchema,
      z.any().meta({ description: 'The Direct Connect gateways.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next page.' }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewaysResultSchema = z.infer<
  typeof DescribeDirectConnectGatewaysResultSchema
>

export const DescribeDirectConnectGatewaysRequestSchema = z.object({
  directConnectGatewayId: z
    .intersection(
      DirectConnectGatewayIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description: 'The token provided in the previous call to retrieve the next page.',
        }),
    )
    .exactOptional(),
})

export type DescribeDirectConnectGatewaysRequestSchema = z.infer<
  typeof DescribeDirectConnectGatewaysRequestSchema
>

export const DescribeHostedConnectionsRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the interconnect or LAG.' }),
  ),
})

export type DescribeHostedConnectionsRequestSchema = z.infer<
  typeof DescribeHostedConnectionsRequestSchema
>

export const DescribeInterconnectLoaResponseSchema = z.object({
  loa: z
    .intersection(
      LoaSchema,
      z
        .any()
        .meta({
          description: 'The Letter of Authorization - Connecting Facility Assignment (LOA-CFA).',
        }),
    )
    .exactOptional(),
})

export type DescribeInterconnectLoaResponseSchema = z.infer<
  typeof DescribeInterconnectLoaResponseSchema
>

export const DescribeInterconnectLoaRequestSchema = z.object({
  interconnectId: z.intersection(
    InterconnectIdSchema,
    z.any().meta({ description: 'The ID of the interconnect.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you supply this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeInterconnectLoaRequestSchema = z.infer<
  typeof DescribeInterconnectLoaRequestSchema
>

export const InterconnectListSchema = z.array(InterconnectSchema)

export type InterconnectListSchema = z.infer<typeof InterconnectListSchema>

export const InterconnectsSchema = z.object({
  interconnects: z
    .intersection(InterconnectListSchema, z.any().meta({ description: 'The interconnects.' }))
    .exactOptional(),
})

export type InterconnectsSchema = z.infer<typeof InterconnectsSchema>

export const DescribeInterconnectsRequestSchema = z.object({
  interconnectId: z
    .intersection(
      InterconnectIdSchema,
      z.any().meta({ description: 'The ID of the interconnect.' }),
    )
    .exactOptional(),
})

export type DescribeInterconnectsRequestSchema = z.infer<typeof DescribeInterconnectsRequestSchema>

export const LagListSchema = z.array(LagSchema)

export type LagListSchema = z.infer<typeof LagListSchema>

export const LagsSchema = z.object({
  lags: z.intersection(LagListSchema, z.any().meta({ description: 'The LAGs.' })).exactOptional(),
})

export type LagsSchema = z.infer<typeof LagsSchema>

export const DescribeLagsRequestSchema = z.object({
  lagId: z
    .intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' }))
    .exactOptional(),
})

export type DescribeLagsRequestSchema = z.infer<typeof DescribeLagsRequestSchema>

export const DescribeLoaRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of a connection, LAG, or interconnect.' }),
  ),
  providerName: z
    .intersection(
      ProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the service provider who establishes connectivity on your behalf. If you specify this parameter, the LOA-CFA lists the provider name alongside your company name as the requester of the cross connect.',
        }),
    )
    .exactOptional(),
  loaContentType: z
    .intersection(
      LoaContentTypeSchema,
      z
        .any()
        .meta({
          description:
            'The standard media type for the LOA-CFA document. The only supported value is application/pdf.',
        }),
    )
    .exactOptional(),
})

export type DescribeLoaRequestSchema = z.infer<typeof DescribeLoaRequestSchema>

export const LocationNameSchema = z.string()

export type LocationNameSchema = z.infer<typeof LocationNameSchema>

export const PortSpeedSchema = z.string()

export type PortSpeedSchema = z.infer<typeof PortSpeedSchema>

export const AvailablePortSpeedsSchema = z.array(PortSpeedSchema)

export type AvailablePortSpeedsSchema = z.infer<typeof AvailablePortSpeedsSchema>

export const ProviderListSchema = z.array(ProviderNameSchema)

export type ProviderListSchema = z.infer<typeof ProviderListSchema>

export const AvailableMacSecPortSpeedsSchema = z.array(PortSpeedSchema)

export type AvailableMacSecPortSpeedsSchema = z.infer<typeof AvailableMacSecPortSpeedsSchema>

export const LocationSchema = z
  .object({
    locationCode: z
      .intersection(LocationCodeSchema, z.any().meta({ description: 'The code for the location.' }))
      .exactOptional(),
    locationName: z
      .intersection(
        LocationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the location. This includes the name of the colocation partner and the physical site of the building.',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Amazon Web Services Region for the location.' }),
      )
      .exactOptional(),
    availablePortSpeeds: z
      .intersection(
        AvailablePortSpeedsSchema,
        z.any().meta({ description: 'The available port speeds for the location.' }),
      )
      .exactOptional(),
    availableProviders: z
      .intersection(
        ProviderListSchema,
        z.any().meta({ description: 'The name of the service provider for the location.' }),
      )
      .exactOptional(),
    availableMacSecPortSpeeds: z
      .intersection(
        AvailableMacSecPortSpeedsSchema,
        z
          .any()
          .meta({
            description: 'The available MAC Security (MACsec) port speeds for the location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an Direct Connect location.' })

export type LocationSchema = z.infer<typeof LocationSchema>

export const LocationListSchema = z.array(LocationSchema)

export type LocationListSchema = z.infer<typeof LocationListSchema>

export const LocationsSchema = z.object({
  locations: z
    .intersection(LocationListSchema, z.any().meta({ description: 'The locations.' }))
    .exactOptional(),
})

export type LocationsSchema = z.infer<typeof LocationsSchema>

export const VendorSchema = z.string()

export type VendorSchema = z.infer<typeof VendorSchema>

export const PlatformSchema = z.string()

export type PlatformSchema = z.infer<typeof PlatformSchema>

export const SoftwareSchema = z.string()

export type SoftwareSchema = z.infer<typeof SoftwareSchema>

export const XsltTemplateNameSchema = z.string()

export type XsltTemplateNameSchema = z.infer<typeof XsltTemplateNameSchema>

export const XsltTemplateNameForMacSecSchema = z.string()

export type XsltTemplateNameForMacSecSchema = z.infer<typeof XsltTemplateNameForMacSecSchema>

export const RouterTypeIdentifierSchema = z.string()

export type RouterTypeIdentifierSchema = z.infer<typeof RouterTypeIdentifierSchema>

export const RouterTypeSchema = z
  .object({
    vendor: z
      .intersection(
        VendorSchema,
        z.any().meta({ description: "The vendor for the virtual interface's router." }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The virtual interface router platform.' }),
      )
      .exactOptional(),
    software: z
      .intersection(SoftwareSchema, z.any().meta({ description: 'The router software. ' }))
      .exactOptional(),
    xsltTemplateName: z
      .intersection(
        XsltTemplateNameSchema,
        z.any().meta({ description: "The template for the virtual interface's router." }),
      )
      .exactOptional(),
    xsltTemplateNameForMacSec: z
      .intersection(
        XsltTemplateNameForMacSecSchema,
        z
          .any()
          .meta({
            description: "The MAC Security (MACsec) template for the virtual interface's router.",
          }),
      )
      .exactOptional(),
    routerTypeIdentifier: z
      .intersection(
        RouterTypeIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the virtual router.' })

export type RouterTypeSchema = z.infer<typeof RouterTypeSchema>

export const DescribeRouterConfigurationResponseSchema = z.object({
  customerRouterConfig: z
    .intersection(
      RouterConfigSchema,
      z.any().meta({ description: 'The customer router configuration.' }),
    )
    .exactOptional(),
  router: z
    .intersection(RouterTypeSchema, z.any().meta({ description: 'The details about the router.' }))
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID assigned to the virtual interface.' }),
    )
    .exactOptional(),
  virtualInterfaceName: z
    .intersection(
      VirtualInterfaceNameSchema,
      z.any().meta({ description: "Provides the details about a virtual interface's router." }),
    )
    .exactOptional(),
})

export type DescribeRouterConfigurationResponseSchema = z.infer<
  typeof DescribeRouterConfigurationResponseSchema
>

export const DescribeRouterConfigurationRequestSchema = z
  .object({
    virtualInterfaceId: z.intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    ),
    routerTypeIdentifier: z
      .intersection(
        RouterTypeIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the router by a combination of vendor, platform, and software version. For example, <code>CiscoSystemsInc-2900SeriesRouters-IOS124</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Provides the details about a virtual interface's router." })

export type DescribeRouterConfigurationRequestSchema = z.infer<
  typeof DescribeRouterConfigurationRequestSchema
>

export const ResourceArnSchema = z.string()

export type ResourceArnSchema = z.infer<typeof ResourceArnSchema>

export const ResourceTagSchema = z
  .object({
    resourceArn: z
      .intersection(
        ResourceArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags.' })).exactOptional(),
  })
  .meta({ description: 'Information about a tag associated with an Direct Connect resource.' })

export type ResourceTagSchema = z.infer<typeof ResourceTagSchema>

export const ResourceTagListSchema = z.array(ResourceTagSchema)

export type ResourceTagListSchema = z.infer<typeof ResourceTagListSchema>

export const DescribeTagsResponseSchema = z.object({
  resourceTags: z
    .intersection(
      ResourceTagListSchema,
      z.any().meta({ description: 'Information about the tags.' }),
    )
    .exactOptional(),
})

export type DescribeTagsResponseSchema = z.infer<typeof DescribeTagsResponseSchema>

export const ResourceArnListSchema = z.array(ResourceArnSchema)

export type ResourceArnListSchema = z.infer<typeof ResourceArnListSchema>

export const DescribeTagsRequestSchema = z.object({
  resourceArns: z.intersection(
    ResourceArnListSchema,
    z.any().meta({ description: 'The Amazon Resource Names (ARNs) of the resources.' }),
  ),
})

export type DescribeTagsRequestSchema = z.infer<typeof DescribeTagsRequestSchema>

export const VirtualGatewayStateSchema = z.string()

export type VirtualGatewayStateSchema = z.infer<typeof VirtualGatewayStateSchema>

export const VirtualGatewaySchema = z
  .object({
    virtualGatewayId: z
      .intersection(
        VirtualGatewayIdSchema,
        z.any().meta({ description: 'The ID of the virtual private gateway.' }),
      )
      .exactOptional(),
    virtualGatewayState: z
      .intersection(
        VirtualGatewayStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the virtual private gateway. The following are the possible values:</p> <ul> <li> <p> <code>pending</code>: Initial state after creating the virtual private gateway.</p> </li> <li> <p> <code>available</code>: Ready for use by a private virtual interface.</p> </li> <li> <p> <code>deleting</code>: Initial state after deleting the virtual private gateway.</p> </li> <li> <p> <code>deleted</code>: The virtual private gateway is deleted. The private virtual interface is unable to send traffic over this gateway.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about a virtual private gateway for a private virtual interface.',
  })

export type VirtualGatewaySchema = z.infer<typeof VirtualGatewaySchema>

export const VirtualGatewayListSchema = z.array(VirtualGatewaySchema)

export type VirtualGatewayListSchema = z.infer<typeof VirtualGatewayListSchema>

export const VirtualGatewaysSchema = z.object({
  virtualGateways: z
    .intersection(
      VirtualGatewayListSchema,
      z.any().meta({ description: 'The virtual private gateways.' }),
    )
    .exactOptional(),
})

export type VirtualGatewaysSchema = z.infer<typeof VirtualGatewaysSchema>

export const VirtualInterfaceListSchema = z.array(VirtualInterfaceSchema)

export type VirtualInterfaceListSchema = z.infer<typeof VirtualInterfaceListSchema>

export const VirtualInterfacesSchema = z.object({
  virtualInterfaces: z
    .intersection(
      VirtualInterfaceListSchema,
      z.any().meta({ description: 'The virtual interfaces' }),
    )
    .exactOptional(),
})

export type VirtualInterfacesSchema = z.infer<typeof VirtualInterfacesSchema>

export const DescribeVirtualInterfacesRequestSchema = z.object({
  connectionId: z
    .intersection(ConnectionIdSchema, z.any().meta({ description: 'The ID of the connection.' }))
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface.' }),
    )
    .exactOptional(),
})

export type DescribeVirtualInterfacesRequestSchema = z.infer<
  typeof DescribeVirtualInterfacesRequestSchema
>

export const DisassociateConnectionFromLagRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z.any().meta({ description: 'The ID of the connection.' }),
  ),
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
})

export type DisassociateConnectionFromLagRequestSchema = z.infer<
  typeof DisassociateConnectionFromLagRequestSchema
>

export const DisassociateMacSecKeyResponseSchema = z.object({
  connectionId: z
    .intersection(
      ConnectionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).',
        }),
    )
    .exactOptional(),
  macSecKeys: z
    .intersection(
      MacSecKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The MAC Security (MACsec) security keys no longer associated with the dedicated connection.',
        }),
    )
    .exactOptional(),
})

export type DisassociateMacSecKeyResponseSchema = z.infer<
  typeof DisassociateMacSecKeyResponseSchema
>

export const DisassociateMacSecKeyRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection (dxcon-xxxx), or the ID of the LAG (dxlag-xxxx).</p> <p>You can use <a>DescribeConnections</a> or <a>DescribeLags</a> to retrieve connection ID.</p>',
      }),
  ),
  secretARN: z.intersection(
    SecretARNSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the MAC Security (MACsec) secret key.</p> <p>You can use <a>DescribeConnections</a> to retrieve the ARN of the MAC Security (MACsec) secret key.</p>',
      }),
  ),
})

export type DisassociateMacSecKeyRequestSchema = z.infer<typeof DisassociateMacSecKeyRequestSchema>

export const TestIdSchema = z.string()

export type TestIdSchema = z.infer<typeof TestIdSchema>

export const BGPPeerIdListSchema = z.array(BGPPeerIdSchema)

export type BGPPeerIdListSchema = z.infer<typeof BGPPeerIdListSchema>

export const FailureTestHistoryStatusSchema = z.string()

export type FailureTestHistoryStatusSchema = z.infer<typeof FailureTestHistoryStatusSchema>

export const TestDurationSchema = z.int()

export type TestDurationSchema = z.infer<typeof TestDurationSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTimeSchema = z.infer<typeof StartTimeSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTimeSchema = z.infer<typeof EndTimeSchema>

export const VirtualInterfaceTestHistorySchema = z
  .object({
    testId: z
      .intersection(
        TestIdSchema,
        z.any().meta({ description: 'The ID of the virtual interface failover test.' }),
      )
      .exactOptional(),
    virtualInterfaceId: z
      .intersection(
        VirtualInterfaceIdSchema,
        z.any().meta({ description: 'The ID of the tested virtual interface.' }),
      )
      .exactOptional(),
    bgpPeers: z
      .intersection(
        BGPPeerIdListSchema,
        z
          .any()
          .meta({
            description:
              'The BGP peers that were put in the DOWN state as part of the virtual interface failover test.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        FailureTestHistoryStatusSchema,
        z.any().meta({ description: 'The status of the virtual interface failover test.' }),
      )
      .exactOptional(),
    ownerAccount: z
      .intersection(
        OwnerAccountSchema,
        z.any().meta({ description: 'The owner ID of the tested virtual interface.' }),
      )
      .exactOptional(),
    testDurationInMinutes: z
      .intersection(
        TestDurationSchema,
        z
          .any()
          .meta({
            description: 'The time that the virtual interface failover test ran in minutes.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        StartTimeSchema,
        z
          .any()
          .meta({ description: 'The time that the virtual interface moves to the DOWN state.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        EndTimeSchema,
        z
          .any()
          .meta({
            description: 'The time that the virtual interface moves out of the DOWN state.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the virtual interface failover test.' })

export type VirtualInterfaceTestHistorySchema = z.infer<typeof VirtualInterfaceTestHistorySchema>

export const VirtualInterfaceTestHistoryListSchema = z.array(VirtualInterfaceTestHistorySchema)

export type VirtualInterfaceTestHistoryListSchema = z.infer<
  typeof VirtualInterfaceTestHistoryListSchema
>

export const ListVirtualInterfaceTestHistoryResponseSchema = z.object({
  virtualInterfaceTestHistory: z
    .intersection(
      VirtualInterfaceTestHistoryListSchema,
      z.any().meta({ description: 'The ID of the tested virtual interface.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListVirtualInterfaceTestHistoryResponseSchema = z.infer<
  typeof ListVirtualInterfaceTestHistoryResponseSchema
>

export const ListVirtualInterfaceTestHistoryRequestSchema = z.object({
  testId: z
    .intersection(
      TestIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface failover test.' }),
    )
    .exactOptional(),
  virtualInterfaceId: z
    .intersection(
      VirtualInterfaceIdSchema,
      z.any().meta({ description: 'The ID of the virtual interface that was tested.' }),
    )
    .exactOptional(),
  bgpPeers: z
    .intersection(
      BGPPeerIdListSchema,
      z
        .any()
        .meta({
          description:
            'The BGP peers that were placed in the DOWN state during the virtual interface failover test.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      FailureTestHistoryStatusSchema,
      z.any().meta({ description: 'The status of the virtual interface failover test.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultSetSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.</p> <p>If <code>MaxResults</code> is given a value larger than 100, only 100 results are returned.</p>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListVirtualInterfaceTestHistoryRequestSchema = z.infer<
  typeof ListVirtualInterfaceTestHistoryRequestSchema
>

export const StartBgpFailoverTestResponseSchema = z.object({
  virtualInterfaceTest: z
    .intersection(
      VirtualInterfaceTestHistorySchema,
      z.any().meta({ description: 'Information about the virtual interface failover test.' }),
    )
    .exactOptional(),
})

export type StartBgpFailoverTestResponseSchema = z.infer<typeof StartBgpFailoverTestResponseSchema>

export const StartBgpFailoverTestRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface you want to test.' }),
  ),
  bgpPeers: z
    .intersection(
      BGPPeerIdListSchema,
      z.any().meta({ description: 'The BGP peers to place in the DOWN state.' }),
    )
    .exactOptional(),
  testDurationInMinutes: z
    .intersection(
      TestDurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The time in minutes that the virtual interface failover test will last.</p> <p>Maximum value: 4,320 minutes (72 hours).</p> <p>Default: 180 minutes (3 hours).</p>',
        }),
    )
    .exactOptional(),
})

export type StartBgpFailoverTestRequestSchema = z.infer<typeof StartBgpFailoverTestRequestSchema>

export const StopBgpFailoverTestResponseSchema = z.object({
  virtualInterfaceTest: z
    .intersection(
      VirtualInterfaceTestHistorySchema,
      z.any().meta({ description: 'Information about the virtual interface failover test.' }),
    )
    .exactOptional(),
})

export type StopBgpFailoverTestResponseSchema = z.infer<typeof StopBgpFailoverTestResponseSchema>

export const StopBgpFailoverTestRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual interface you no longer want to test.' }),
  ),
})

export type StopBgpFailoverTestRequestSchema = z.infer<typeof StopBgpFailoverTestRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tags to add.' })),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The tag keys of the tags to remove.' }),
  ),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = z.object({
  connectionId: z.intersection(
    ConnectionIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the dedicated connection.</p> <p>You can use <a>DescribeConnections</a> to retrieve the connection ID.</p>',
      }),
  ),
  connectionName: z
    .intersection(
      ConnectionNameSchema,
      z.any().meta({ description: 'The name of the connection.' }),
    )
    .exactOptional(),
  encryptionMode: z
    .intersection(
      EncryptionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The connection MAC Security (MACsec) encryption mode.</p> <p>The valid values are <code>no_encrypt</code>, <code>should_encrypt</code>, and <code>must_encrypt</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateConnectionRequestSchema = z.infer<typeof UpdateConnectionRequestSchema>

export const UpdateDirectConnectGatewayResponseSchema = z.object({
  directConnectGateway: DirectConnectGatewaySchema.exactOptional(),
})

export type UpdateDirectConnectGatewayResponseSchema = z.infer<
  typeof UpdateDirectConnectGatewayResponseSchema
>

export const UpdateDirectConnectGatewayRequestSchema = z.object({
  directConnectGatewayId: z.intersection(
    DirectConnectGatewayIdSchema,
    z.any().meta({ description: 'The ID of the Direct Connect gateway to update.' }),
  ),
  newDirectConnectGatewayName: z.intersection(
    DirectConnectGatewayNameSchema,
    z.any().meta({ description: 'The new name for the Direct Connect gateway.' }),
  ),
})

export type UpdateDirectConnectGatewayRequestSchema = z.infer<
  typeof UpdateDirectConnectGatewayRequestSchema
>

export const UpdateDirectConnectGatewayAssociationResultSchema = z.object({
  directConnectGatewayAssociation: DirectConnectGatewayAssociationSchema.exactOptional(),
})

export type UpdateDirectConnectGatewayAssociationResultSchema = z.infer<
  typeof UpdateDirectConnectGatewayAssociationResultSchema
>

export const UpdateDirectConnectGatewayAssociationRequestSchema = z.object({
  associationId: z
    .intersection(
      DirectConnectGatewayAssociationIdSchema,
      z.any().meta({ description: 'The ID of the Direct Connect gateway association.' }),
    )
    .exactOptional(),
  addAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description: 'The Amazon VPC prefixes to advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
  removeAllowedPrefixesToDirectConnectGateway: z
    .intersection(
      RouteFilterPrefixListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon VPC prefixes to no longer advertise to the Direct Connect gateway.',
        }),
    )
    .exactOptional(),
})

export type UpdateDirectConnectGatewayAssociationRequestSchema = z.infer<
  typeof UpdateDirectConnectGatewayAssociationRequestSchema
>

export const UpdateLagRequestSchema = z.object({
  lagId: z.intersection(LagIdSchema, z.any().meta({ description: 'The ID of the LAG.' })),
  lagName: z
    .intersection(LagNameSchema, z.any().meta({ description: 'The name of the LAG.' }))
    .exactOptional(),
  minimumLinks: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of physical connections that must be operational for the LAG itself to be operational.',
        }),
    )
    .exactOptional(),
  encryptionMode: z
    .intersection(
      EncryptionModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The LAG MAC Security (MACsec) encryption mode.</p> <p>Amazon Web Services applies the value to all connections which are part of the LAG.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateLagRequestSchema = z.infer<typeof UpdateLagRequestSchema>

export const UpdateVirtualInterfaceAttributesRequestSchema = z.object({
  virtualInterfaceId: z.intersection(
    VirtualInterfaceIdSchema,
    z.any().meta({ description: 'The ID of the virtual private interface.' }),
  ),
  mtu: z
    .intersection(
      MTUSchema,
      z
        .any()
        .meta({
          description:
            'The maximum transmission unit (MTU), in bytes. The supported values are 1500 and 9001. The default value is 1500.',
        }),
    )
    .exactOptional(),
  enableSiteLink: z
    .intersection(
      EnableSiteLinkSchema,
      z.any().meta({ description: 'Indicates whether to enable or disable SiteLink.' }),
    )
    .exactOptional(),
  virtualInterfaceName: z
    .intersection(
      VirtualInterfaceNameSchema,
      z.any().meta({ description: 'The name of the virtual private interface.' }),
    )
    .exactOptional(),
})

export type UpdateVirtualInterfaceAttributesRequestSchema = z.infer<
  typeof UpdateVirtualInterfaceAttributesRequestSchema
>
