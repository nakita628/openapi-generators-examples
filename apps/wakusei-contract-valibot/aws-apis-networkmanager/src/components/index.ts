import * as v from 'valibot'

export const CoreNetworkIdSchema = v.pipe(
  v.string(),
  v.regex(/^core-network-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type CoreNetworkIdSchema = v.InferOutput<typeof CoreNetworkIdSchema>

export const CoreNetworkArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type CoreNetworkArnSchema = v.InferOutput<typeof CoreNetworkArnSchema>

export const AttachmentIdSchema = v.pipe(
  v.string(),
  v.regex(/^attachment-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type AttachmentIdSchema = v.InferOutput<typeof AttachmentIdSchema>

export const AWSAccountIdSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12))

export type AWSAccountIdSchema = v.InferOutput<typeof AWSAccountIdSchema>

export const AttachmentTypeSchema = v.picklist([
  'CONNECT',
  'SITE_TO_SITE_VPN',
  'VPC',
  'TRANSIT_GATEWAY_ROUTE_TABLE',
])

export type AttachmentTypeSchema = v.InferOutput<typeof AttachmentTypeSchema>

export const AttachmentStateSchema = v.picklist([
  'REJECTED',
  'PENDING_ATTACHMENT_ACCEPTANCE',
  'CREATING',
  'FAILED',
  'AVAILABLE',
  'UPDATING',
  'PENDING_NETWORK_UPDATE',
  'PENDING_TAG_ACCEPTANCE',
  'DELETING',
])

export type AttachmentStateSchema = v.InferOutput<typeof AttachmentStateSchema>

export const ExternalRegionCodeSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type ExternalRegionCodeSchema = v.InferOutput<typeof ExternalRegionCodeSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(1500),
)

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const ConstrainedStringSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ConstrainedStringSchema = v.InferOutput<typeof ConstrainedStringSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tag key.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tag value.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a tag.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const ProposedSegmentChangeSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of key-value tags that changed for the segment.')),
      ]),
      AttachmentPolicyRuleNumber: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The rule number in the policy document that applies to this change.'),
        ),
      ]),
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The name of the segment to change.')),
      ]),
    }),
  ),
  v.description(
    'Describes a proposed segment change. In some cases, the segment change must first be evaluated and accepted. ',
  ),
)

export type ProposedSegmentChangeSchema = v.InferOutput<typeof ProposedSegmentChangeSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeSchema = v.InferOutput<typeof DateTimeSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      CoreNetworkArn: v.intersect([
        CoreNetworkArnSchema,
        v.pipe(v.any(), v.description('The ARN of a core network.')),
      ]),
      AttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the attachment.')),
      ]),
      OwnerAccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the attachment account owner.')),
      ]),
      AttachmentType: v.intersect([
        AttachmentTypeSchema,
        v.pipe(v.any(), v.description('The type of attachment.')),
      ]),
      State: v.intersect([
        AttachmentStateSchema,
        v.pipe(v.any(), v.description('The state of the attachment.')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Region where the edge is located.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The attachment resource ARN.')),
      ]),
      AttachmentPolicyRuleNumber: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The policy rule number associated with the attachment.')),
      ]),
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The name of the segment attachment.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the attachment.')),
      ]),
      ProposedSegmentChange: v.intersect([
        ProposedSegmentChangeSchema,
        v.pipe(v.any(), v.description('The attachment to move from one segment to another.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the attachment was created.')),
      ]),
      UpdatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the attachment was last updated.')),
      ]),
    }),
  ),
  v.description('Describes a core network attachment.'),
)

export type AttachmentSchema = v.InferOutput<typeof AttachmentSchema>

export const AcceptAttachmentResponseSchema = v.partial(
  v.object({
    Attachment: v.intersect([
      AttachmentSchema,
      v.pipe(v.any(), v.description('The response to the attachment request. ')),
    ]),
  }),
)

export type AcceptAttachmentResponseSchema = v.InferOutput<typeof AcceptAttachmentResponseSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConnectPeerIdSchema = v.pipe(
  v.string(),
  v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type ConnectPeerIdSchema = v.InferOutput<typeof ConnectPeerIdSchema>

export const GlobalNetworkIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type GlobalNetworkIdSchema = v.InferOutput<typeof GlobalNetworkIdSchema>

export const DeviceIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type DeviceIdSchema = v.InferOutput<typeof DeviceIdSchema>

export const LinkIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type LinkIdSchema = v.InferOutput<typeof LinkIdSchema>

export const ConnectPeerAssociationStateSchema = v.picklist([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type ConnectPeerAssociationStateSchema = v.InferOutput<
  typeof ConnectPeerAssociationStateSchema
>

export const ConnectPeerAssociationSchema = v.pipe(
  v.partial(
    v.object({
      ConnectPeerId: v.intersect([
        ConnectPeerIdSchema,
        v.pipe(v.any(), v.description('The ID of the Connect peer.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the device to connect to.')),
      ]),
      LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
      State: v.intersect([
        ConnectPeerAssociationStateSchema,
        v.pipe(v.any(), v.description('The state of the Connect peer association.')),
      ]),
    }),
  ),
  v.description('Describes a core network Connect peer association.'),
)

export type ConnectPeerAssociationSchema = v.InferOutput<typeof ConnectPeerAssociationSchema>

export const AssociateConnectPeerResponseSchema = v.partial(
  v.object({
    ConnectPeerAssociation: v.intersect([
      ConnectPeerAssociationSchema,
      v.pipe(v.any(), v.description('The response to the Connect peer request.')),
    ]),
  }),
)

export type AssociateConnectPeerResponseSchema = v.InferOutput<
  typeof AssociateConnectPeerResponseSchema
>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CustomerGatewayArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type CustomerGatewayArnSchema = v.InferOutput<typeof CustomerGatewayArnSchema>

export const CustomerGatewayAssociationStateSchema = v.picklist([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type CustomerGatewayAssociationStateSchema = v.InferOutput<
  typeof CustomerGatewayAssociationStateSchema
>

export const CustomerGatewayAssociationSchema = v.pipe(
  v.partial(
    v.object({
      CustomerGatewayArn: v.intersect([
        CustomerGatewayArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the customer gateway.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the device.')),
      ]),
      LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
      State: v.intersect([
        CustomerGatewayAssociationStateSchema,
        v.pipe(v.any(), v.description('The association state.')),
      ]),
    }),
  ),
  v.description('Describes the association between a customer gateway, a device, and a link.'),
)

export type CustomerGatewayAssociationSchema = v.InferOutput<
  typeof CustomerGatewayAssociationSchema
>

export const AssociateCustomerGatewayResponseSchema = v.partial(
  v.object({
    CustomerGatewayAssociation: v.intersect([
      CustomerGatewayAssociationSchema,
      v.pipe(v.any(), v.description('The customer gateway association.')),
    ]),
  }),
)

export type AssociateCustomerGatewayResponseSchema = v.InferOutput<
  typeof AssociateCustomerGatewayResponseSchema
>

export const LinkAssociationStateSchema = v.picklist([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type LinkAssociationStateSchema = v.InferOutput<typeof LinkAssociationStateSchema>

export const LinkAssociationSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The device ID for the link association.')),
      ]),
      LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
      LinkAssociationState: v.intersect([
        LinkAssociationStateSchema,
        v.pipe(v.any(), v.description('The state of the association.')),
      ]),
    }),
  ),
  v.description('Describes the association between a device and a link.'),
)

export type LinkAssociationSchema = v.InferOutput<typeof LinkAssociationSchema>

export const AssociateLinkResponseSchema = v.partial(
  v.object({
    LinkAssociation: v.intersect([
      LinkAssociationSchema,
      v.pipe(v.any(), v.description('The link association.')),
    ]),
  }),
)

export type AssociateLinkResponseSchema = v.InferOutput<typeof AssociateLinkResponseSchema>

export const TransitGatewayConnectPeerArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type TransitGatewayConnectPeerArnSchema = v.InferOutput<
  typeof TransitGatewayConnectPeerArnSchema
>

export const TransitGatewayConnectPeerAssociationStateSchema = v.picklist([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
])

export type TransitGatewayConnectPeerAssociationStateSchema = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationStateSchema
>

export const TransitGatewayConnectPeerAssociationSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayConnectPeerArn: v.intersect([
        TransitGatewayConnectPeerArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the transit gateway Connect peer.'),
        ),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the device.')),
      ]),
      LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
      State: v.intersect([
        TransitGatewayConnectPeerAssociationStateSchema,
        v.pipe(v.any(), v.description('The state of the association.')),
      ]),
    }),
  ),
  v.description('Describes a transit gateway Connect peer association.'),
)

export type TransitGatewayConnectPeerAssociationSchema = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationSchema
>

export const AssociateTransitGatewayConnectPeerResponseSchema = v.partial(
  v.object({
    TransitGatewayConnectPeerAssociation: v.intersect([
      TransitGatewayConnectPeerAssociationSchema,
      v.pipe(v.any(), v.description('The transit gateway Connect peer association.')),
    ]),
  }),
)

export type AssociateTransitGatewayConnectPeerResponseSchema = v.InferOutput<
  typeof AssociateTransitGatewayConnectPeerResponseSchema
>

export const TunnelProtocolSchema = v.literal('GRE')

export type TunnelProtocolSchema = v.InferOutput<typeof TunnelProtocolSchema>

export const ConnectAttachmentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Protocol: v.intersect([
        TunnelProtocolSchema,
        v.pipe(v.any(), v.description('The protocol used for the attachment connection.')),
      ]),
    }),
  ),
  v.description('Describes a core network Connect attachment options.'),
)

export type ConnectAttachmentOptionsSchema = v.InferOutput<typeof ConnectAttachmentOptionsSchema>

export const ConnectAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('The attachment details.')),
      ]),
      TransportAttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the transport attachment.')),
      ]),
      Options: v.intersect([
        ConnectAttachmentOptionsSchema,
        v.pipe(v.any(), v.description('Options for connecting an attachment.')),
      ]),
    }),
  ),
  v.description('Describes a core network Connect attachment.'),
)

export type ConnectAttachmentSchema = v.InferOutput<typeof ConnectAttachmentSchema>

export const CreateConnectAttachmentResponseSchema = v.partial(
  v.object({
    ConnectAttachment: v.intersect([
      ConnectAttachmentSchema,
      v.pipe(v.any(), v.description('The response to a Connect attachment request.')),
    ]),
  }),
)

export type CreateConnectAttachmentResponseSchema = v.InferOutput<
  typeof CreateConnectAttachmentResponseSchema
>

export const ConnectPeerStateSchema = v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'])

export type ConnectPeerStateSchema = v.InferOutput<typeof ConnectPeerStateSchema>

export const IPAddressSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type IPAddressSchema = v.InferOutput<typeof IPAddressSchema>

export const ConstrainedStringListSchema = v.array(ConstrainedStringSchema)

export type ConstrainedStringListSchema = v.InferOutput<typeof ConstrainedStringListSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const ConnectPeerBgpConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkAsn: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The ASN of the Coret Network.')),
      ]),
      PeerAsn: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The ASN of the Connect peer.')),
      ]),
      CoreNetworkAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('The address of a core network.')),
      ]),
      PeerAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('The address of a core network Connect peer.')),
      ]),
    }),
  ),
  v.description('Describes a core network BGP configuration.'),
)

export type ConnectPeerBgpConfigurationSchema = v.InferOutput<
  typeof ConnectPeerBgpConfigurationSchema
>

export const ConnectPeerBgpConfigurationListSchema = v.array(ConnectPeerBgpConfigurationSchema)

export type ConnectPeerBgpConfigurationListSchema = v.InferOutput<
  typeof ConnectPeerBgpConfigurationListSchema
>

export const ConnectPeerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('The IP address of a core network.')),
      ]),
      PeerAddress: v.intersect([
        IPAddressSchema,
        v.pipe(v.any(), v.description('The IP address of the Connect peer.')),
      ]),
      InsideCidrBlocks: v.intersect([
        ConstrainedStringListSchema,
        v.pipe(
          v.any(),
          v.description('The inside IP addresses used for a Connect peer configuration.'),
        ),
      ]),
      Protocol: v.intersect([
        TunnelProtocolSchema,
        v.pipe(v.any(), v.description('The protocol used for a Connect peer configuration.')),
      ]),
      BgpConfigurations: v.intersect([
        ConnectPeerBgpConfigurationListSchema,
        v.pipe(v.any(), v.description('The Connect peer BGP configurations.')),
      ]),
    }),
  ),
  v.description('Describes a core network Connect peer configuration.'),
)

export type ConnectPeerConfigurationSchema = v.InferOutput<typeof ConnectPeerConfigurationSchema>

export const ConnectPeerSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      ConnectAttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the attachment to connect.')),
      ]),
      ConnectPeerId: v.intersect([
        ConnectPeerIdSchema,
        v.pipe(v.any(), v.description('The ID of the Connect peer.')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Connect peer Regions where edges are located.')),
      ]),
      State: v.intersect([
        ConnectPeerStateSchema,
        v.pipe(v.any(), v.description('The state of the Connect peer.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the Connect peer was created.')),
      ]),
      Configuration: v.intersect([
        ConnectPeerConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of the Connect peer.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The list of key-value tags associated with the Connect peer.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a core network Connect peer.'),
)

export type ConnectPeerSchema = v.InferOutput<typeof ConnectPeerSchema>

export const CreateConnectPeerResponseSchema = v.partial(
  v.object({
    ConnectPeer: v.intersect([
      ConnectPeerSchema,
      v.pipe(v.any(), v.description('The response to the request.')),
    ]),
  }),
)

export type CreateConnectPeerResponseSchema = v.InferOutput<typeof CreateConnectPeerResponseSchema>

export const ConnectionIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type ConnectionIdSchema = v.InferOutput<typeof ConnectionIdSchema>

export const ConnectionArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type ConnectionArnSchema = v.InferOutput<typeof ConnectionArnSchema>

export const ConnectionStateSchema = v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type ConnectionStateSchema = v.InferOutput<typeof ConnectionStateSchema>

export const ConnectionSchema = v.pipe(
  v.partial(
    v.object({
      ConnectionId: v.intersect([
        ConnectionIdSchema,
        v.pipe(v.any(), v.description('The ID of the connection.')),
      ]),
      ConnectionArn: v.intersect([
        ConnectionArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the connection.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the first device in the connection.')),
      ]),
      ConnectedDeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the second device in the connection.')),
      ]),
      LinkId: v.intersect([
        LinkIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the link for the first device in the connection.'),
        ),
      ]),
      ConnectedLinkId: v.intersect([
        LinkIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the link for the second device in the connection.'),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the connection.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the connection was created.')),
      ]),
      State: v.intersect([
        ConnectionStateSchema,
        v.pipe(v.any(), v.description('The state of the connection.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the connection.')),
      ]),
    }),
  ),
  v.description('Describes a connection.'),
)

export type ConnectionSchema = v.InferOutput<typeof ConnectionSchema>

export const CreateConnectionResponseSchema = v.partial(
  v.object({
    Connection: v.intersect([
      ConnectionSchema,
      v.pipe(v.any(), v.description('Information about the connection.')),
    ]),
  }),
)

export type CreateConnectionResponseSchema = v.InferOutput<typeof CreateConnectionResponseSchema>

export const CoreNetworkStateSchema = v.picklist(['CREATING', 'UPDATING', 'AVAILABLE', 'DELETING'])

export type CoreNetworkStateSchema = v.InferOutput<typeof CoreNetworkStateSchema>

export const ExternalRegionCodeListSchema = v.array(ExternalRegionCodeSchema)

export type ExternalRegionCodeListSchema = v.InferOutput<typeof ExternalRegionCodeListSchema>

export const CoreNetworkSegmentSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The name of a core network segment.')),
      ]),
      EdgeLocations: v.intersect([
        ExternalRegionCodeListSchema,
        v.pipe(v.any(), v.description('The Regions where the edges are located.')),
      ]),
      SharedSegments: v.intersect([
        ConstrainedStringListSchema,
        v.pipe(v.any(), v.description('The shared segments of a core network.')),
      ]),
    }),
  ),
  v.description(
    'Describes a core network segment, which are dedicated routes. Only attachments within this segment can communicate with each other.',
  ),
)

export type CoreNetworkSegmentSchema = v.InferOutput<typeof CoreNetworkSegmentSchema>

export const CoreNetworkSegmentListSchema = v.array(CoreNetworkSegmentSchema)

export type CoreNetworkSegmentListSchema = v.InferOutput<typeof CoreNetworkSegmentListSchema>

export const CoreNetworkEdgeSchema = v.pipe(
  v.partial(
    v.object({
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Region where a core network edge is located.')),
      ]),
      Asn: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The ASN of a core network edge.')),
      ]),
      InsideCidrBlocks: v.intersect([
        ConstrainedStringListSchema,
        v.pipe(v.any(), v.description('The inside IP addresses used for core network edges.')),
      ]),
    }),
  ),
  v.description('Describes a core network edge.'),
)

export type CoreNetworkEdgeSchema = v.InferOutput<typeof CoreNetworkEdgeSchema>

export const CoreNetworkEdgeListSchema = v.array(CoreNetworkEdgeSchema)

export type CoreNetworkEdgeListSchema = v.InferOutput<typeof CoreNetworkEdgeListSchema>

export const CoreNetworkSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the global network that your core network is a part of. '),
        ),
      ]),
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      CoreNetworkArn: v.intersect([
        CoreNetworkArnSchema,
        v.pipe(v.any(), v.description('The ARN of a core network.')),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of a core network.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when a core network was created.')),
      ]),
      State: v.intersect([
        CoreNetworkStateSchema,
        v.pipe(v.any(), v.description('The current state of a core network.')),
      ]),
      Segments: v.intersect([
        CoreNetworkSegmentListSchema,
        v.pipe(v.any(), v.description('The segments within a core network.')),
      ]),
      Edges: v.intersect([
        CoreNetworkEdgeListSchema,
        v.pipe(v.any(), v.description('The edges within a core network.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The list of key-value tags associated with a core network.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a core network.'),
)

export type CoreNetworkSchema = v.InferOutput<typeof CoreNetworkSchema>

export const CreateCoreNetworkResponseSchema = v.partial(
  v.object({
    CoreNetwork: v.intersect([
      CoreNetworkSchema,
      v.pipe(v.any(), v.description('Returns details about a core network.')),
    ]),
  }),
)

export type CreateCoreNetworkResponseSchema = v.InferOutput<typeof CreateCoreNetworkResponseSchema>

export const CoreNetworkPolicyExceptionSchema = v.any()

export type CoreNetworkPolicyExceptionSchema = v.InferOutput<
  typeof CoreNetworkPolicyExceptionSchema
>

export const DeviceArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type DeviceArnSchema = v.InferOutput<typeof DeviceArnSchema>

export const SubnetArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\/subnet-[0-9a-f]{8,17}$|^$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type SubnetArnSchema = v.InferOutput<typeof SubnetArnSchema>

export const AWSLocationSchema = v.pipe(
  v.partial(
    v.object({
      Zone: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
          ),
        ),
      ]),
      SubnetArn: v.intersect([
        SubnetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a location in Amazon Web Services.'),
)

export type AWSLocationSchema = v.InferOutput<typeof AWSLocationSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The physical address.')),
      ]),
      Latitude: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The latitude.')),
      ]),
      Longitude: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The longitude.')),
      ]),
    }),
  ),
  v.description('Describes a location.'),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const SiteIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type SiteIdSchema = v.InferOutput<typeof SiteIdSchema>

export const DeviceStateSchema = v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type DeviceStateSchema = v.InferOutput<typeof DeviceStateSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The ID of the device.')),
      ]),
      DeviceArn: v.intersect([
        DeviceArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the device.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      AWSLocation: v.intersect([
        AWSLocationSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services location of the device.')),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the device.')),
      ]),
      Type: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The device type.')),
      ]),
      Vendor: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The device vendor.')),
      ]),
      Model: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The device model.')),
      ]),
      SerialNumber: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The device serial number.')),
      ]),
      Location: v.intersect([LocationSchema, v.pipe(v.any(), v.description('The site location.'))]),
      SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The site ID.'))]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the site was created.')),
      ]),
      State: v.intersect([DeviceStateSchema, v.pipe(v.any(), v.description('The device state.'))]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the device.')),
      ]),
    }),
  ),
  v.description('Describes a device.'),
)

export type DeviceSchema = v.InferOutput<typeof DeviceSchema>

export const CreateDeviceResponseSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(v.any(), v.description('Information about the device.')),
    ]),
  }),
)

export type CreateDeviceResponseSchema = v.InferOutput<typeof CreateDeviceResponseSchema>

export const GlobalNetworkArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type GlobalNetworkArnSchema = v.InferOutput<typeof GlobalNetworkArnSchema>

export const GlobalNetworkStateSchema = v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type GlobalNetworkStateSchema = v.InferOutput<typeof GlobalNetworkStateSchema>

export const GlobalNetworkSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      GlobalNetworkArn: v.intersect([
        GlobalNetworkArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the global network.')),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the global network.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the global network was created.')),
      ]),
      State: v.intersect([
        GlobalNetworkStateSchema,
        v.pipe(v.any(), v.description('The state of the global network.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags for the global network.')),
      ]),
    }),
  ),
  v.description(
    'Describes a global network. This is a single private network acting as a high-level container for your network objects, including an Amazon Web Services-managed Core Network.',
  ),
)

export type GlobalNetworkSchema = v.InferOutput<typeof GlobalNetworkSchema>

export const CreateGlobalNetworkResponseSchema = v.partial(
  v.object({
    GlobalNetwork: v.intersect([
      GlobalNetworkSchema,
      v.pipe(v.any(), v.description('Information about the global network object.')),
    ]),
  }),
)

export type CreateGlobalNetworkResponseSchema = v.InferOutput<
  typeof CreateGlobalNetworkResponseSchema
>

export const LinkArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type LinkArnSchema = v.InferOutput<typeof LinkArnSchema>

export const BandwidthSchema = v.pipe(
  v.partial(
    v.object({
      UploadSpeed: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Upload speed in Mbps.')),
      ]),
      DownloadSpeed: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Download speed in Mbps.')),
      ]),
    }),
  ),
  v.description('Describes bandwidth information.'),
)

export type BandwidthSchema = v.InferOutput<typeof BandwidthSchema>

export const LinkStateSchema = v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type LinkStateSchema = v.InferOutput<typeof LinkStateSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
      LinkArn: v.intersect([
        LinkArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the link.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the link.')),
      ]),
      Type: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The type of the link.')),
      ]),
      Bandwidth: v.intersect([
        BandwidthSchema,
        v.pipe(v.any(), v.description('The bandwidth for the link.')),
      ]),
      Provider: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The provider of the link.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the link was created.')),
      ]),
      State: v.intersect([
        LinkStateSchema,
        v.pipe(v.any(), v.description('The state of the link.')),
      ]),
      Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the link.'))]),
    }),
  ),
  v.description('Describes a link.'),
)

export type LinkSchema = v.InferOutput<typeof LinkSchema>

export const CreateLinkResponseSchema = v.partial(
  v.object({
    Link: v.intersect([LinkSchema, v.pipe(v.any(), v.description('Information about the link.'))]),
  }),
)

export type CreateLinkResponseSchema = v.InferOutput<typeof CreateLinkResponseSchema>

export const SiteArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type SiteArnSchema = v.InferOutput<typeof SiteArnSchema>

export const SiteStateSchema = v.picklist(['PENDING', 'AVAILABLE', 'DELETING', 'UPDATING'])

export type SiteStateSchema = v.InferOutput<typeof SiteStateSchema>

export const SiteSchema = v.pipe(
  v.partial(
    v.object({
      SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
      SiteArn: v.intersect([
        SiteArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the site.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of the site.')),
      ]),
      Location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The location of the site.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the site was created.')),
      ]),
      State: v.intersect([
        SiteStateSchema,
        v.pipe(v.any(), v.description('The state of the site.')),
      ]),
      Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags for the site.'))]),
    }),
  ),
  v.description('Describes a site.'),
)

export type SiteSchema = v.InferOutput<typeof SiteSchema>

export const CreateSiteResponseSchema = v.partial(
  v.object({
    Site: v.intersect([SiteSchema, v.pipe(v.any(), v.description('Information about the site.'))]),
  }),
)

export type CreateSiteResponseSchema = v.InferOutput<typeof CreateSiteResponseSchema>

export const VpnConnectionArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type VpnConnectionArnSchema = v.InferOutput<typeof VpnConnectionArnSchema>

export const SiteToSiteVpnAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('Provides details about a site-to-site VPN attachment.')),
      ]),
      VpnConnectionArn: v.intersect([
        VpnConnectionArnSchema,
        v.pipe(v.any(), v.description('The ARN of the site-to-site VPN attachment. ')),
      ]),
    }),
  ),
  v.description('Creates a site-to-site VPN attachment.'),
)

export type SiteToSiteVpnAttachmentSchema = v.InferOutput<typeof SiteToSiteVpnAttachmentSchema>

export const CreateSiteToSiteVpnAttachmentResponseSchema = v.partial(
  v.object({
    SiteToSiteVpnAttachment: v.intersect([
      SiteToSiteVpnAttachmentSchema,
      v.pipe(v.any(), v.description('Details about a site-to-site VPN attachment.')),
    ]),
  }),
)

export type CreateSiteToSiteVpnAttachmentResponseSchema = v.InferOutput<
  typeof CreateSiteToSiteVpnAttachmentResponseSchema
>

export const PeeringIdSchema = v.pipe(
  v.string(),
  v.regex(/^peering-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type PeeringIdSchema = v.InferOutput<typeof PeeringIdSchema>

export const PeeringTypeSchema = v.literal('TRANSIT_GATEWAY')

export type PeeringTypeSchema = v.InferOutput<typeof PeeringTypeSchema>

export const PeeringStateSchema = v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'])

export type PeeringStateSchema = v.InferOutput<typeof PeeringStateSchema>

export const PeeringSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the core network for the peering request.')),
      ]),
      CoreNetworkArn: v.intersect([
        CoreNetworkArnSchema,
        v.pipe(v.any(), v.description('The ARN of a core network.')),
      ]),
      PeeringId: v.intersect([
        PeeringIdSchema,
        v.pipe(v.any(), v.description('The ID of the peering attachment. ')),
      ]),
      OwnerAccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account owner.')),
      ]),
      PeeringType: v.intersect([
        PeeringTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of peering. This will be <code>TRANSIT_GATEWAY</code>.'),
        ),
      ]),
      State: v.intersect([
        PeeringStateSchema,
        v.pipe(v.any(), v.description('The current state of the peering connection. ')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The edge location for the peer.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The resource ARN of the peer.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of key-value tags associated with the peering.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the attachment peer was created.')),
      ]),
    }),
  ),
  v.description('Describes a peering connection.'),
)

export type PeeringSchema = v.InferOutput<typeof PeeringSchema>

export const TransitGatewayArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type TransitGatewayArnSchema = v.InferOutput<typeof TransitGatewayArnSchema>

export const TransitGatewayPeeringAttachmentIdSchema = v.pipe(
  v.string(),
  v.regex(/^tgw-attach-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type TransitGatewayPeeringAttachmentIdSchema = v.InferOutput<
  typeof TransitGatewayPeeringAttachmentIdSchema
>

export const TransitGatewayPeeringSchema = v.pipe(
  v.partial(
    v.object({
      Peering: v.intersect([
        PeeringSchema,
        v.pipe(v.any(), v.description('Describes a transit gateway peer connection.')),
      ]),
      TransitGatewayArn: v.intersect([
        TransitGatewayArnSchema,
        v.pipe(v.any(), v.description('The ARN of the transit gateway.')),
      ]),
      TransitGatewayPeeringAttachmentId: v.intersect([
        TransitGatewayPeeringAttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the transit gateway peering attachment.')),
      ]),
    }),
  ),
  v.description('Describes a transit gateway peering attachment.'),
)

export type TransitGatewayPeeringSchema = v.InferOutput<typeof TransitGatewayPeeringSchema>

export const CreateTransitGatewayPeeringResponseSchema = v.partial(
  v.object({
    TransitGatewayPeering: v.intersect([
      TransitGatewayPeeringSchema,
      v.pipe(
        v.any(),
        v.description('Returns information about the transit gateway peering connection request.'),
      ),
    ]),
  }),
)

export type CreateTransitGatewayPeeringResponseSchema = v.InferOutput<
  typeof CreateTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRouteTableArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type TransitGatewayRouteTableArnSchema = v.InferOutput<
  typeof TransitGatewayRouteTableArnSchema
>

export const TransitGatewayRouteTableAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: AttachmentSchema,
      PeeringId: v.intersect([
        PeeringIdSchema,
        v.pipe(v.any(), v.description('The ID of the peering attachment.')),
      ]),
      TransitGatewayRouteTableArn: v.intersect([
        TransitGatewayRouteTableArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the transit gateway attachment route table. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a transit gateway route table attachment.'),
)

export type TransitGatewayRouteTableAttachmentSchema = v.InferOutput<
  typeof TransitGatewayRouteTableAttachmentSchema
>

export const CreateTransitGatewayRouteTableAttachmentResponseSchema = v.partial(
  v.object({
    TransitGatewayRouteTableAttachment: v.intersect([
      TransitGatewayRouteTableAttachmentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The route table associated with the create transit gateway route table attachment request.',
        ),
      ),
    ]),
  }),
)

export type CreateTransitGatewayRouteTableAttachmentResponseSchema = v.InferOutput<
  typeof CreateTransitGatewayRouteTableAttachmentResponseSchema
>

export const SubnetArnListSchema = v.array(SubnetArnSchema)

export type SubnetArnListSchema = v.InferOutput<typeof SubnetArnListSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const VpcOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Ipv6Support: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether IPv6 is supported.')),
      ]),
      ApplianceModeSupport: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the VPC options.'),
)

export type VpcOptionsSchema = v.InferOutput<typeof VpcOptionsSchema>

export const VpcAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      Attachment: v.intersect([
        AttachmentSchema,
        v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
      ]),
      SubnetArns: v.intersect([
        SubnetArnListSchema,
        v.pipe(v.any(), v.description('The subnet ARNs.')),
      ]),
      Options: v.intersect([
        VpcOptionsSchema,
        v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
      ]),
    }),
  ),
  v.description('Describes a VPC attachment.'),
)

export type VpcAttachmentSchema = v.InferOutput<typeof VpcAttachmentSchema>

export const CreateVpcAttachmentResponseSchema = v.partial(
  v.object({
    VpcAttachment: v.intersect([
      VpcAttachmentSchema,
      v.pipe(v.any(), v.description('Provides details about the VPC attachment.')),
    ]),
  }),
)

export type CreateVpcAttachmentResponseSchema = v.InferOutput<
  typeof CreateVpcAttachmentResponseSchema
>

export const DeleteAttachmentResponseSchema = v.partial(
  v.object({
    Attachment: v.intersect([
      AttachmentSchema,
      v.pipe(v.any(), v.description('Information about the deleted attachment.')),
    ]),
  }),
)

export type DeleteAttachmentResponseSchema = v.InferOutput<typeof DeleteAttachmentResponseSchema>

export const DeleteConnectPeerResponseSchema = v.partial(
  v.object({
    ConnectPeer: v.intersect([
      ConnectPeerSchema,
      v.pipe(v.any(), v.description('Information about the deleted Connect peer.')),
    ]),
  }),
)

export type DeleteConnectPeerResponseSchema = v.InferOutput<typeof DeleteConnectPeerResponseSchema>

export const DeleteConnectionResponseSchema = v.partial(
  v.object({
    Connection: v.intersect([
      ConnectionSchema,
      v.pipe(v.any(), v.description('Information about the connection.')),
    ]),
  }),
)

export type DeleteConnectionResponseSchema = v.InferOutput<typeof DeleteConnectionResponseSchema>

export const DeleteCoreNetworkResponseSchema = v.partial(
  v.object({
    CoreNetwork: v.intersect([
      CoreNetworkSchema,
      v.pipe(v.any(), v.description('Information about the deleted core network.')),
    ]),
  }),
)

export type DeleteCoreNetworkResponseSchema = v.InferOutput<typeof DeleteCoreNetworkResponseSchema>

export const CoreNetworkPolicyAliasSchema = v.picklist(['LIVE', 'LATEST'])

export type CoreNetworkPolicyAliasSchema = v.InferOutput<typeof CoreNetworkPolicyAliasSchema>

export const ChangeSetStateSchema = v.picklist([
  'PENDING_GENERATION',
  'FAILED_GENERATION',
  'READY_TO_EXECUTE',
  'EXECUTING',
  'EXECUTION_SUCCEEDED',
  'OUT_OF_DATE',
])

export type ChangeSetStateSchema = v.InferOutput<typeof ChangeSetStateSchema>

export const ServerSideStringSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type ServerSideStringSchema = v.InferOutput<typeof ServerSideStringSchema>

export const CoreNetworkPolicyErrorSchema = v.pipe(
  v.object({
    ErrorCode: v.intersect([
      ServerSideStringSchema,
      v.pipe(v.any(), v.description('The error code associated with a core network policy error.')),
    ]),
    Message: v.intersect([
      ServerSideStringSchema,
      v.pipe(
        v.any(),
        v.description('The message associated with a core network policy error code.'),
      ),
    ]),
    Path: v.optional(
      v.intersect([
        ServerSideStringSchema,
        v.pipe(
          v.any(),
          v.description('The JSON path where the error was discovered in the policy document.'),
        ),
      ]),
    ),
  }),
  v.description('Provides details about an error in a core network policy.'),
)

export type CoreNetworkPolicyErrorSchema = v.InferOutput<typeof CoreNetworkPolicyErrorSchema>

export const CoreNetworkPolicyErrorListSchema = v.array(CoreNetworkPolicyErrorSchema)

export type CoreNetworkPolicyErrorListSchema = v.InferOutput<
  typeof CoreNetworkPolicyErrorListSchema
>

export const CoreNetworkPolicyDocumentSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type CoreNetworkPolicyDocumentSchema = v.InferOutput<typeof CoreNetworkPolicyDocumentSchema>

export const CoreNetworkPolicySchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      PolicyVersionId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The ID of the policy version.')),
      ]),
      Alias: v.intersect([
        CoreNetworkPolicyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether a core network policy is the current LIVE policy or the most recently submitted policy.',
          ),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of a core network policy.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when a core network policy was created.')),
      ]),
      ChangeSetState: v.intersect([
        ChangeSetStateSchema,
        v.pipe(v.any(), v.description('The state of a core network policy.')),
      ]),
      PolicyErrors: v.intersect([
        CoreNetworkPolicyErrorListSchema,
        v.pipe(v.any(), v.description('Describes any errors in a core network policy.')),
      ]),
      PolicyDocument: v.intersect([
        CoreNetworkPolicyDocumentSchema,
        v.pipe(v.any(), v.description('Describes a core network policy.')),
      ]),
    }),
  ),
  v.description('Describes a core network policy. You can have only one LIVE Core Policy.'),
)

export type CoreNetworkPolicySchema = v.InferOutput<typeof CoreNetworkPolicySchema>

export const DeleteCoreNetworkPolicyVersionResponseSchema = v.partial(
  v.object({
    CoreNetworkPolicy: v.intersect([
      CoreNetworkPolicySchema,
      v.pipe(v.any(), v.description('Returns information about the deleted policy version. ')),
    ]),
  }),
)

export type DeleteCoreNetworkPolicyVersionResponseSchema = v.InferOutput<
  typeof DeleteCoreNetworkPolicyVersionResponseSchema
>

export const DeleteDeviceResponseSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(v.any(), v.description('Information about the device.')),
    ]),
  }),
)

export type DeleteDeviceResponseSchema = v.InferOutput<typeof DeleteDeviceResponseSchema>

export const DeleteGlobalNetworkResponseSchema = v.partial(
  v.object({
    GlobalNetwork: v.intersect([
      GlobalNetworkSchema,
      v.pipe(v.any(), v.description('Information about the global network.')),
    ]),
  }),
)

export type DeleteGlobalNetworkResponseSchema = v.InferOutput<
  typeof DeleteGlobalNetworkResponseSchema
>

export const DeleteLinkResponseSchema = v.partial(
  v.object({
    Link: v.intersect([LinkSchema, v.pipe(v.any(), v.description('Information about the link.'))]),
  }),
)

export type DeleteLinkResponseSchema = v.InferOutput<typeof DeleteLinkResponseSchema>

export const DeletePeeringResponseSchema = v.partial(
  v.object({
    Peering: v.intersect([
      PeeringSchema,
      v.pipe(v.any(), v.description('Information about a deleted peering connection.')),
    ]),
  }),
)

export type DeletePeeringResponseSchema = v.InferOutput<typeof DeletePeeringResponseSchema>

export const DeleteResourcePolicyResponseSchema = v.partial(v.object({}))

export type DeleteResourcePolicyResponseSchema = v.InferOutput<
  typeof DeleteResourcePolicyResponseSchema
>

export const DeleteSiteResponseSchema = v.partial(
  v.object({
    Site: v.intersect([SiteSchema, v.pipe(v.any(), v.description('Information about the site.'))]),
  }),
)

export type DeleteSiteResponseSchema = v.InferOutput<typeof DeleteSiteResponseSchema>

export const TransitGatewayRegistrationStateSchema = v.picklist([
  'PENDING',
  'AVAILABLE',
  'DELETING',
  'DELETED',
  'FAILED',
])

export type TransitGatewayRegistrationStateSchema = v.InferOutput<
  typeof TransitGatewayRegistrationStateSchema
>

export const TransitGatewayRegistrationStateReasonSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        TransitGatewayRegistrationStateSchema,
        v.pipe(v.any(), v.description('The code for the state reason.')),
      ]),
      Message: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The message for the state reason.')),
      ]),
    }),
  ),
  v.description('Describes the status of a transit gateway registration.'),
)

export type TransitGatewayRegistrationStateReasonSchema = v.InferOutput<
  typeof TransitGatewayRegistrationStateReasonSchema
>

export const TransitGatewayRegistrationSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      TransitGatewayArn: v.intersect([
        TransitGatewayArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the transit gateway.')),
      ]),
      State: v.intersect([
        TransitGatewayRegistrationStateReasonSchema,
        v.pipe(v.any(), v.description('The state of the transit gateway registration.')),
      ]),
    }),
  ),
  v.description('Describes the registration of a transit gateway to a global network.'),
)

export type TransitGatewayRegistrationSchema = v.InferOutput<
  typeof TransitGatewayRegistrationSchema
>

export const DeregisterTransitGatewayResponseSchema = v.partial(
  v.object({
    TransitGatewayRegistration: v.intersect([
      TransitGatewayRegistrationSchema,
      v.pipe(v.any(), v.description('The transit gateway registration information.')),
    ]),
  }),
)

export type DeregisterTransitGatewayResponseSchema = v.InferOutput<
  typeof DeregisterTransitGatewayResponseSchema
>

export const GlobalNetworkListSchema = v.array(GlobalNetworkSchema)

export type GlobalNetworkListSchema = v.InferOutput<typeof GlobalNetworkListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const DescribeGlobalNetworksResponseSchema = v.partial(
  v.object({
    GlobalNetworks: v.intersect([
      GlobalNetworkListSchema,
      v.pipe(v.any(), v.description('Information about the global networks.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type DescribeGlobalNetworksResponseSchema = v.InferOutput<
  typeof DescribeGlobalNetworksResponseSchema
>

export const DisassociateConnectPeerResponseSchema = v.partial(
  v.object({
    ConnectPeerAssociation: v.intersect([
      ConnectPeerAssociationSchema,
      v.pipe(v.any(), v.description('Describes the Connect peer association.')),
    ]),
  }),
)

export type DisassociateConnectPeerResponseSchema = v.InferOutput<
  typeof DisassociateConnectPeerResponseSchema
>

export const DisassociateCustomerGatewayResponseSchema = v.partial(
  v.object({
    CustomerGatewayAssociation: v.intersect([
      CustomerGatewayAssociationSchema,
      v.pipe(v.any(), v.description('Information about the customer gateway association.')),
    ]),
  }),
)

export type DisassociateCustomerGatewayResponseSchema = v.InferOutput<
  typeof DisassociateCustomerGatewayResponseSchema
>

export const DisassociateLinkResponseSchema = v.partial(
  v.object({
    LinkAssociation: v.intersect([
      LinkAssociationSchema,
      v.pipe(v.any(), v.description('Information about the link association.')),
    ]),
  }),
)

export type DisassociateLinkResponseSchema = v.InferOutput<typeof DisassociateLinkResponseSchema>

export const DisassociateTransitGatewayConnectPeerResponseSchema = v.partial(
  v.object({
    TransitGatewayConnectPeerAssociation: v.intersect([
      TransitGatewayConnectPeerAssociationSchema,
      v.pipe(v.any(), v.description('The transit gateway Connect peer association.')),
    ]),
  }),
)

export type DisassociateTransitGatewayConnectPeerResponseSchema = v.InferOutput<
  typeof DisassociateTransitGatewayConnectPeerResponseSchema
>

export const ExecuteCoreNetworkChangeSetResponseSchema = v.partial(v.object({}))

export type ExecuteCoreNetworkChangeSetResponseSchema = v.InferOutput<
  typeof ExecuteCoreNetworkChangeSetResponseSchema
>

export const GetConnectAttachmentResponseSchema = v.partial(
  v.object({
    ConnectAttachment: v.intersect([
      ConnectAttachmentSchema,
      v.pipe(v.any(), v.description('Details about the Connect attachment.')),
    ]),
  }),
)

export type GetConnectAttachmentResponseSchema = v.InferOutput<
  typeof GetConnectAttachmentResponseSchema
>

export const GetConnectPeerResponseSchema = v.partial(
  v.object({
    ConnectPeer: v.intersect([
      ConnectPeerSchema,
      v.pipe(v.any(), v.description('Returns information about a core network Connect peer.')),
    ]),
  }),
)

export type GetConnectPeerResponseSchema = v.InferOutput<typeof GetConnectPeerResponseSchema>

export const ConnectPeerAssociationListSchema = v.array(ConnectPeerAssociationSchema)

export type ConnectPeerAssociationListSchema = v.InferOutput<
  typeof ConnectPeerAssociationListSchema
>

export const GetConnectPeerAssociationsResponseSchema = v.partial(
  v.object({
    ConnectPeerAssociations: v.intersect([
      ConnectPeerAssociationListSchema,
      v.pipe(v.any(), v.description('Displays a list of Connect peer associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetConnectPeerAssociationsResponseSchema = v.InferOutput<
  typeof GetConnectPeerAssociationsResponseSchema
>

export const ConnectionListSchema = v.array(ConnectionSchema)

export type ConnectionListSchema = v.InferOutput<typeof ConnectionListSchema>

export const GetConnectionsResponseSchema = v.partial(
  v.object({
    Connections: v.intersect([
      ConnectionListSchema,
      v.pipe(v.any(), v.description('Information about the connections.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to use for the next page of results.')),
    ]),
  }),
)

export type GetConnectionsResponseSchema = v.InferOutput<typeof GetConnectionsResponseSchema>

export const GetCoreNetworkResponseSchema = v.partial(
  v.object({
    CoreNetwork: v.intersect([
      CoreNetworkSchema,
      v.pipe(v.any(), v.description('Details about a core network.')),
    ]),
  }),
)

export type GetCoreNetworkResponseSchema = v.InferOutput<typeof GetCoreNetworkResponseSchema>

export const ChangeTypeSchema = v.picklist([
  'CORE_NETWORK_SEGMENT',
  'CORE_NETWORK_EDGE',
  'ATTACHMENT_MAPPING',
  'ATTACHMENT_ROUTE_PROPAGATION',
  'ATTACHMENT_ROUTE_STATIC',
  'CORE_NETWORK_CONFIGURATION',
  'SEGMENTS_CONFIGURATION',
  'SEGMENT_ACTIONS_CONFIGURATION',
  'ATTACHMENT_POLICIES_CONFIGURATION',
])

export type ChangeTypeSchema = v.InferOutput<typeof ChangeTypeSchema>

export const ChangeActionSchema = v.picklist(['ADD', 'MODIFY', 'REMOVE'])

export type ChangeActionSchema = v.InferOutput<typeof ChangeActionSchema>

export const ChangeStatusSchema = v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED'])

export type ChangeStatusSchema = v.InferOutput<typeof ChangeStatusSchema>

export const CoreNetworkChangeEventValuesSchema = v.pipe(
  v.partial(
    v.object({
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The edge location for the core network change event.')),
      ]),
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description('The segment name if the change event is associated with a segment.'),
        ),
      ]),
      AttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the attachment if the change event is associated with an attachment. ',
          ),
        ),
      ]),
      Cidr: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description('For a <code>STATIC_ROUTE</code> event, this is the IP address.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a core network change event.'),
)

export type CoreNetworkChangeEventValuesSchema = v.InferOutput<
  typeof CoreNetworkChangeEventValuesSchema
>

export const CoreNetworkChangeEventSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ChangeTypeSchema,
        v.pipe(v.any(), v.description('Describes the type of change event. ')),
      ]),
      Action: v.intersect([
        ChangeActionSchema,
        v.pipe(v.any(), v.description('The action taken for the change event.')),
      ]),
      IdentifierPath: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
          ),
        ),
      ]),
      EventTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp for an event change in status.')),
      ]),
      Status: v.intersect([
        ChangeStatusSchema,
        v.pipe(v.any(), v.description('The status of the core network change event.')),
      ]),
      Values: v.intersect([
        CoreNetworkChangeEventValuesSchema,
        v.pipe(v.any(), v.description('Details of the change event.')),
      ]),
    }),
  ),
  v.description(
    'Describes a core network change event. This can be a change to a segment, attachment, route, etc.',
  ),
)

export type CoreNetworkChangeEventSchema = v.InferOutput<typeof CoreNetworkChangeEventSchema>

export const CoreNetworkChangeEventListSchema = v.array(CoreNetworkChangeEventSchema)

export type CoreNetworkChangeEventListSchema = v.InferOutput<
  typeof CoreNetworkChangeEventListSchema
>

export const GetCoreNetworkChangeEventsResponseSchema = v.partial(
  v.object({
    CoreNetworkChangeEvents: v.intersect([
      CoreNetworkChangeEventListSchema,
      v.pipe(
        v.any(),
        v.description('The response to <code>GetCoreNetworkChangeEventsRequest</code>.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetCoreNetworkChangeEventsResponseSchema = v.InferOutput<
  typeof GetCoreNetworkChangeEventsResponseSchema
>

export const CoreNetworkChangeValuesSchema = v.pipe(
  v.partial(
    v.object({
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The names of the segments in a core network.')),
      ]),
      EdgeLocations: v.intersect([
        ExternalRegionCodeListSchema,
        v.pipe(v.any(), v.description('The Regions where edges are located in a core network. ')),
      ]),
      Asn: v.intersect([LongSchema, v.pipe(v.any(), v.description('The ASN of a core network.'))]),
      Cidr: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The IP addresses used for a core network.')),
      ]),
      DestinationIdentifier: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the destination.')),
      ]),
      InsideCidrBlocks: v.intersect([
        ConstrainedStringListSchema,
        v.pipe(
          v.any(),
          v.description('The inside IP addresses used for core network change values.'),
        ),
      ]),
      SharedSegments: v.intersect([
        ConstrainedStringListSchema,
        v.pipe(v.any(), v.description('The shared segments for a core network change value. ')),
      ]),
    }),
  ),
  v.description('Describes a core network change.'),
)

export type CoreNetworkChangeValuesSchema = v.InferOutput<typeof CoreNetworkChangeValuesSchema>

export const CoreNetworkChangeSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([ChangeTypeSchema, v.pipe(v.any(), v.description('The type of change.'))]),
      Action: v.intersect([
        ChangeActionSchema,
        v.pipe(v.any(), v.description('The action to take for a core network.')),
      ]),
      Identifier: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The resource identifier.')),
      ]),
      PreviousValues: v.intersect([
        CoreNetworkChangeValuesSchema,
        v.pipe(v.any(), v.description('The previous values for a core network.')),
      ]),
      NewValues: v.intersect([
        CoreNetworkChangeValuesSchema,
        v.pipe(v.any(), v.description('The new value for a core network')),
      ]),
      IdentifierPath: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Uniquely identifies the path for a change within the changeset. For example, the <code>IdentifierPath</code> for a core network segment change might be <code>"CORE_NETWORK_SEGMENT/us-east-1/devsegment"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details describing a core network change.'),
)

export type CoreNetworkChangeSchema = v.InferOutput<typeof CoreNetworkChangeSchema>

export const CoreNetworkChangeListSchema = v.array(CoreNetworkChangeSchema)

export type CoreNetworkChangeListSchema = v.InferOutput<typeof CoreNetworkChangeListSchema>

export const GetCoreNetworkChangeSetResponseSchema = v.partial(
  v.object({
    CoreNetworkChanges: v.intersect([
      CoreNetworkChangeListSchema,
      v.pipe(v.any(), v.description('Describes a core network changes.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetCoreNetworkChangeSetResponseSchema = v.InferOutput<
  typeof GetCoreNetworkChangeSetResponseSchema
>

export const GetCoreNetworkPolicyResponseSchema = v.partial(
  v.object({
    CoreNetworkPolicy: v.intersect([
      CoreNetworkPolicySchema,
      v.pipe(v.any(), v.description('The details about a core network policy.')),
    ]),
  }),
)

export type GetCoreNetworkPolicyResponseSchema = v.InferOutput<
  typeof GetCoreNetworkPolicyResponseSchema
>

export const CustomerGatewayAssociationListSchema = v.array(CustomerGatewayAssociationSchema)

export type CustomerGatewayAssociationListSchema = v.InferOutput<
  typeof CustomerGatewayAssociationListSchema
>

export const GetCustomerGatewayAssociationsResponseSchema = v.partial(
  v.object({
    CustomerGatewayAssociations: v.intersect([
      CustomerGatewayAssociationListSchema,
      v.pipe(v.any(), v.description('The customer gateway associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetCustomerGatewayAssociationsResponseSchema = v.InferOutput<
  typeof GetCustomerGatewayAssociationsResponseSchema
>

export const DeviceListSchema = v.array(DeviceSchema)

export type DeviceListSchema = v.InferOutput<typeof DeviceListSchema>

export const GetDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([DeviceListSchema, v.pipe(v.any(), v.description('The devices.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetDevicesResponseSchema = v.InferOutput<typeof GetDevicesResponseSchema>

export const LinkAssociationListSchema = v.array(LinkAssociationSchema)

export type LinkAssociationListSchema = v.InferOutput<typeof LinkAssociationListSchema>

export const GetLinkAssociationsResponseSchema = v.partial(
  v.object({
    LinkAssociations: v.intersect([
      LinkAssociationListSchema,
      v.pipe(v.any(), v.description('The link associations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetLinkAssociationsResponseSchema = v.InferOutput<
  typeof GetLinkAssociationsResponseSchema
>

export const LinkListSchema = v.array(LinkSchema)

export type LinkListSchema = v.InferOutput<typeof LinkListSchema>

export const GetLinksResponseSchema = v.partial(
  v.object({
    Links: v.intersect([LinkListSchema, v.pipe(v.any(), v.description('The links.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetLinksResponseSchema = v.InferOutput<typeof GetLinksResponseSchema>

export const NetworkResourceCountSchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      Count: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The resource count.'))]),
    }),
  ),
  v.description('Describes a resource count.'),
)

export type NetworkResourceCountSchema = v.InferOutput<typeof NetworkResourceCountSchema>

export const NetworkResourceCountListSchema = v.array(NetworkResourceCountSchema)

export type NetworkResourceCountListSchema = v.InferOutput<typeof NetworkResourceCountListSchema>

export const GetNetworkResourceCountsResponseSchema = v.partial(
  v.object({
    NetworkResourceCounts: v.intersect([
      NetworkResourceCountListSchema,
      v.pipe(v.any(), v.description('The count of resources.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetNetworkResourceCountsResponseSchema = v.InferOutput<
  typeof GetNetworkResourceCountsResponseSchema
>

export const RelationshipSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      To: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
    }),
  ),
  v.description('Describes a resource relationship.'),
)

export type RelationshipSchema = v.InferOutput<typeof RelationshipSchema>

export const RelationshipListSchema = v.array(RelationshipSchema)

export type RelationshipListSchema = v.InferOutput<typeof RelationshipListSchema>

export const GetNetworkResourceRelationshipsResponseSchema = v.partial(
  v.object({
    Relationships: v.intersect([
      RelationshipListSchema,
      v.pipe(v.any(), v.description('The resource relationships.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetNetworkResourceRelationshipsResponseSchema = v.InferOutput<
  typeof GetNetworkResourceRelationshipsResponseSchema
>

export const NetworkResourceMetadataMapSchema = v.record(v.string(), ConstrainedStringSchema)

export type NetworkResourceMetadataMapSchema = v.InferOutput<
  typeof NetworkResourceMetadataMapSchema
>

export const NetworkResourceSchema = v.pipe(
  v.partial(
    v.object({
      RegisteredGatewayArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway.')),
      ]),
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      AwsRegion: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
      ]),
      AccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      ResourceType: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resource type.</p> <p>The following are the supported resource types for Direct Connect:</p> <ul> <li> <p> <code>dxcon</code> </p> </li> <li> <p> <code>dx-gateway</code> </p> </li> <li> <p> <code>dx-vif</code> </p> </li> </ul> <p>The following are the supported resource types for Network Manager:</p> <ul> <li> <p> <code>connection</code> </p> </li> <li> <p> <code>device</code> </p> </li> <li> <p> <code>link</code> </p> </li> <li> <p> <code>site</code> </p> </li> </ul> <p>The following are the supported resource types for Amazon VPC:</p> <ul> <li> <p> <code>customer-gateway</code> </p> </li> <li> <p> <code>transit-gateway</code> </p> </li> <li> <p> <code>transit-gateway-attachment</code> </p> </li> <li> <p> <code>transit-gateway-connect-peer</code> </p> </li> <li> <p> <code>transit-gateway-route-table</code> </p> </li> <li> <p> <code>vpn-connection</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ResourceId: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the resource.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      Definition: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
          ),
        ),
      ]),
      DefinitionTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the resource definition was retrieved.')),
      ]),
      Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tags.'))]),
      Metadata: v.intersect([
        NetworkResourceMetadataMapSchema,
        v.pipe(v.any(), v.description('The resource metadata.')),
      ]),
    }),
  ),
  v.description('Describes a network resource.'),
)

export type NetworkResourceSchema = v.InferOutput<typeof NetworkResourceSchema>

export const NetworkResourceListSchema = v.array(NetworkResourceSchema)

export type NetworkResourceListSchema = v.InferOutput<typeof NetworkResourceListSchema>

export const GetNetworkResourcesResponseSchema = v.partial(
  v.object({
    NetworkResources: v.intersect([
      NetworkResourceListSchema,
      v.pipe(v.any(), v.description('The network resources.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetNetworkResourcesResponseSchema = v.InferOutput<
  typeof GetNetworkResourcesResponseSchema
>

export const CoreNetworkSegmentEdgeIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The name of the segment edge.')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Region where the segment edge is located.')),
      ]),
    }),
  ),
  v.description('Returns details about a core network edge.'),
)

export type CoreNetworkSegmentEdgeIdentifierSchema = v.InferOutput<
  typeof CoreNetworkSegmentEdgeIdentifierSchema
>

export const RouteTableTypeSchema = v.picklist([
  'TRANSIT_GATEWAY_ROUTE_TABLE',
  'CORE_NETWORK_SEGMENT',
])

export type RouteTableTypeSchema = v.InferOutput<typeof RouteTableTypeSchema>

export const TransitGatewayAttachmentIdSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type TransitGatewayAttachmentIdSchema = v.InferOutput<
  typeof TransitGatewayAttachmentIdSchema
>

export const NetworkRouteDestinationSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkAttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network attachment.')),
      ]),
      TransitGatewayAttachmentId: v.intersect([
        TransitGatewayAttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of the transit gateway attachment.')),
      ]),
      SegmentName: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The name of the segment.')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The edge location for the network destination.')),
      ]),
      ResourceType: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      ResourceId: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the resource.')),
      ]),
    }),
  ),
  v.description('Describes the destination of a network route.'),
)

export type NetworkRouteDestinationSchema = v.InferOutput<typeof NetworkRouteDestinationSchema>

export const NetworkRouteDestinationListSchema = v.array(NetworkRouteDestinationSchema)

export type NetworkRouteDestinationListSchema = v.InferOutput<
  typeof NetworkRouteDestinationListSchema
>

export const RouteStateSchema = v.picklist(['ACTIVE', 'BLACKHOLE'])

export type RouteStateSchema = v.InferOutput<typeof RouteStateSchema>

export const RouteTypeSchema = v.picklist(['PROPAGATED', 'STATIC'])

export type RouteTypeSchema = v.InferOutput<typeof RouteTypeSchema>

export const NetworkRouteSchema = v.pipe(
  v.partial(
    v.object({
      DestinationCidrBlock: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the route, such as a CIDR block.')),
      ]),
      Destinations: v.intersect([
        NetworkRouteDestinationListSchema,
        v.pipe(v.any(), v.description('The destinations.')),
      ]),
      PrefixListId: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the prefix list.')),
      ]),
      State: v.intersect([
        RouteStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route state. The possible values are <code>active</code> and <code>blackhole</code>.',
          ),
        ),
      ]),
      Type: v.intersect([
        RouteTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The route type. The possible values are <code>propagated</code> and <code>static</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a network route.'),
)

export type NetworkRouteSchema = v.InferOutput<typeof NetworkRouteSchema>

export const NetworkRouteListSchema = v.array(NetworkRouteSchema)

export type NetworkRouteListSchema = v.InferOutput<typeof NetworkRouteListSchema>

export const GetNetworkRoutesResponseSchema = v.partial(
  v.object({
    RouteTableArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the route table.')),
    ]),
    CoreNetworkSegmentEdge: v.intersect([
      CoreNetworkSegmentEdgeIdentifierSchema,
      v.pipe(v.any(), v.description('Describes a core network segment edge.')),
    ]),
    RouteTableType: v.intersect([
      RouteTableTypeSchema,
      v.pipe(v.any(), v.description('The route table type.')),
    ]),
    RouteTableTimestamp: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The route table creation time.')),
    ]),
    NetworkRoutes: v.intersect([
      NetworkRouteListSchema,
      v.pipe(v.any(), v.description('The network routes.')),
    ]),
  }),
)

export type GetNetworkRoutesResponseSchema = v.InferOutput<typeof GetNetworkRoutesResponseSchema>

export const FilterValueSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/),
  v.maxCodePoints(255),
)

export type FilterValueSchema = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.array(FilterValueSchema)

export type FilterValuesSchema = v.InferOutput<typeof FilterValuesSchema>

export const ConnectionTypeSchema = v.picklist(['BGP', 'IPSEC'])

export type ConnectionTypeSchema = v.InferOutput<typeof ConnectionTypeSchema>

export const ConnectionStatusSchema = v.picklist(['UP', 'DOWN'])

export type ConnectionStatusSchema = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionHealthSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ConnectionTypeSchema,
        v.pipe(v.any(), v.description('The connection type.')),
      ]),
      Status: v.intersect([
        ConnectionStatusSchema,
        v.pipe(v.any(), v.description('The connection status.')),
      ]),
      Timestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the status was last updated.')),
      ]),
    }),
  ),
  v.description('Describes connection health.'),
)

export type ConnectionHealthSchema = v.InferOutput<typeof ConnectionHealthSchema>

export const NetworkTelemetrySchema = v.pipe(
  v.partial(
    v.object({
      RegisteredGatewayArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway.')),
      ]),
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      AwsRegion: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region.')),
      ]),
      AccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      ResourceType: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      ResourceId: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the resource.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      Address: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The address.')),
      ]),
      Health: v.intersect([
        ConnectionHealthSchema,
        v.pipe(v.any(), v.description('The connection health.')),
      ]),
    }),
  ),
  v.description('Describes the telemetry information for a resource.'),
)

export type NetworkTelemetrySchema = v.InferOutput<typeof NetworkTelemetrySchema>

export const NetworkTelemetryListSchema = v.array(NetworkTelemetrySchema)

export type NetworkTelemetryListSchema = v.InferOutput<typeof NetworkTelemetryListSchema>

export const GetNetworkTelemetryResponseSchema = v.partial(
  v.object({
    NetworkTelemetry: v.intersect([
      NetworkTelemetryListSchema,
      v.pipe(v.any(), v.description('The network telemetry.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetNetworkTelemetryResponseSchema = v.InferOutput<
  typeof GetNetworkTelemetryResponseSchema
>

export const ResourcePolicyDocumentSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type ResourcePolicyDocumentSchema = v.InferOutput<typeof ResourcePolicyDocumentSchema>

export const GetResourcePolicyResponseSchema = v.partial(
  v.object({
    PolicyDocument: v.intersect([
      ResourcePolicyDocumentSchema,
      v.pipe(v.any(), v.description('The resource policy document.')),
    ]),
  }),
)

export type GetResourcePolicyResponseSchema = v.InferOutput<typeof GetResourcePolicyResponseSchema>

export const RouteAnalysisStatusSchema = v.picklist(['RUNNING', 'COMPLETED', 'FAILED'])

export type RouteAnalysisStatusSchema = v.InferOutput<typeof RouteAnalysisStatusSchema>

export const TransitGatewayAttachmentArnSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type TransitGatewayAttachmentArnSchema = v.InferOutput<
  typeof TransitGatewayAttachmentArnSchema
>

export const RouteAnalysisEndpointOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayAttachmentArn: v.intersect([
        TransitGatewayAttachmentArnSchema,
        v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
      ]),
      TransitGatewayArn: v.intersect([
        TransitGatewayArnSchema,
        v.pipe(v.any(), v.description('The ARN of the transit gateway.')),
      ]),
      IpAddress: v.intersect([IPAddressSchema, v.pipe(v.any(), v.description('The IP address.'))]),
    }),
  ),
  v.description('Describes a source or a destination.'),
)

export type RouteAnalysisEndpointOptionsSchema = v.InferOutput<
  typeof RouteAnalysisEndpointOptionsSchema
>

export const RouteAnalysisCompletionResultCodeSchema = v.picklist(['CONNECTED', 'NOT_CONNECTED'])

export type RouteAnalysisCompletionResultCodeSchema = v.InferOutput<
  typeof RouteAnalysisCompletionResultCodeSchema
>

export const RouteAnalysisCompletionReasonCodeSchema = v.picklist([
  'TRANSIT_GATEWAY_ATTACHMENT_NOT_FOUND',
  'TRANSIT_GATEWAY_ATTACHMENT_NOT_IN_TRANSIT_GATEWAY',
  'CYCLIC_PATH_DETECTED',
  'TRANSIT_GATEWAY_ATTACHMENT_STABLE_ROUTE_TABLE_NOT_FOUND',
  'ROUTE_NOT_FOUND',
  'BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND',
  'INACTIVE_ROUTE_FOR_DESTINATION_FOUND',
  'TRANSIT_GATEWAY_ATTACHMENT_ATTACH_ARN_NO_MATCH',
  'MAX_HOPS_EXCEEDED',
  'POSSIBLE_MIDDLEBOX',
  'NO_DESTINATION_ARN_PROVIDED',
])

export type RouteAnalysisCompletionReasonCodeSchema = v.InferOutput<
  typeof RouteAnalysisCompletionReasonCodeSchema
>

export const ReasonContextValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type ReasonContextValueSchema = v.InferOutput<typeof ReasonContextValueSchema>

export const ReasonContextMapSchema = v.record(v.string(), ReasonContextValueSchema)

export type ReasonContextMapSchema = v.InferOutput<typeof ReasonContextMapSchema>

export const RouteAnalysisCompletionSchema = v.pipe(
  v.partial(
    v.object({
      ResultCode: v.intersect([
        RouteAnalysisCompletionResultCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result of the analysis. If the status is <code>NOT_CONNECTED</code>, check the reason code.',
          ),
        ),
      ]),
      ReasonCode: v.intersect([
        RouteAnalysisCompletionReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reason code. Available only if a connection is not found.</p> <ul> <li> <p> <code>BLACKHOLE_ROUTE_FOR_DESTINATION_FOUND</code> - Found a black hole route with the destination CIDR block.</p> </li> <li> <p> <code>CYCLIC_PATH_DETECTED</code> - Found the same resource multiple times while traversing the path.</p> </li> <li> <p> <code>INACTIVE_ROUTE_FOR_DESTINATION_FOUND</code> - Found an inactive route with the destination CIDR block.</p> </li> <li> <p> <code>MAX_HOPS_EXCEEDED</code> - Analysis exceeded 64 hops without finding the destination.</p> </li> <li> <p> <code>ROUTE_NOT_FOUND</code> - Cannot find a route table with the destination CIDR block.</p> </li> <li> <p> <code>TGW_ATTACH_ARN_NO_MATCH</code> - Found an attachment, but not with the correct destination ARN.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_FOUND</code> - Cannot find an attachment.</p> </li> <li> <p> <code>TGW_ATTACH_NOT_IN_TGW</code> - Found an attachment, but not to the correct transit gateway.</p> </li> <li> <p> <code>TGW_ATTACH_STABLE_ROUTE_TABLE_NOT_FOUND</code> - The state of the route table association is not associated.</p> </li> </ul>',
          ),
        ),
      ]),
      ReasonContext: v.intersect([
        ReasonContextMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the path. Available only if a connection is not found.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of an analysis at completion.'),
)

export type RouteAnalysisCompletionSchema = v.InferOutput<typeof RouteAnalysisCompletionSchema>

export const NetworkResourceSummarySchema = v.pipe(
  v.partial(
    v.object({
      RegisteredGatewayArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the gateway.')),
      ]),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the resource.')),
      ]),
      ResourceType: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      Definition: v.intersect([
        ConstrainedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the resource, in JSON format. Network Manager gets this information by describing the resource using its Describe API call.',
          ),
        ),
      ]),
      NameTag: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The value for the Name tag.')),
      ]),
      IsMiddlebox: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether this is a middlebox appliance.')),
      ]),
    }),
  ),
  v.description('Describes a network resource.'),
)

export type NetworkResourceSummarySchema = v.InferOutput<typeof NetworkResourceSummarySchema>

export const PathComponentSchema = v.pipe(
  v.partial(
    v.object({
      Sequence: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The sequence number in the path. The destination is 0.')),
      ]),
      Resource: v.intersect([
        NetworkResourceSummarySchema,
        v.pipe(v.any(), v.description('The resource.')),
      ]),
      DestinationCidrBlock: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The destination CIDR block in the route table.')),
      ]),
    }),
  ),
  v.description('Describes a path component.'),
)

export type PathComponentSchema = v.InferOutput<typeof PathComponentSchema>

export const PathComponentListSchema = v.array(PathComponentSchema)

export type PathComponentListSchema = v.InferOutput<typeof PathComponentListSchema>

export const RouteAnalysisPathSchema = v.pipe(
  v.partial(
    v.object({
      CompletionStatus: v.intersect([
        RouteAnalysisCompletionSchema,
        v.pipe(v.any(), v.description('The status of the analysis at completion.')),
      ]),
      Path: v.intersect([
        PathComponentListSchema,
        v.pipe(v.any(), v.description('The route analysis path.')),
      ]),
    }),
  ),
  v.description('Describes a route analysis path.'),
)

export type RouteAnalysisPathSchema = v.InferOutput<typeof RouteAnalysisPathSchema>

export const RouteAnalysisSchema = v.pipe(
  v.partial(
    v.object({
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of the global network.')),
      ]),
      OwnerAccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the AWS account that created the route analysis.'),
        ),
      ]),
      RouteAnalysisId: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The ID of the route analysis.')),
      ]),
      StartTimestamp: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time that the analysis started.')),
      ]),
      Status: v.intersect([
        RouteAnalysisStatusSchema,
        v.pipe(v.any(), v.description('The status of the route analysis.')),
      ]),
      Source: v.intersect([
        RouteAnalysisEndpointOptionsSchema,
        v.pipe(v.any(), v.description('The source.')),
      ]),
      Destination: v.intersect([
        RouteAnalysisEndpointOptionsSchema,
        v.pipe(v.any(), v.description('The destination.')),
      ]),
      IncludeReturnPath: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to analyze the return path. The return path is not analyzed if the forward path analysis does not succeed.',
          ),
        ),
      ]),
      UseMiddleboxes: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to include the location of middlebox appliances in the route analysis.',
          ),
        ),
      ]),
      ForwardPath: v.intersect([
        RouteAnalysisPathSchema,
        v.pipe(v.any(), v.description('The forward path.')),
      ]),
      ReturnPath: v.intersect([
        RouteAnalysisPathSchema,
        v.pipe(v.any(), v.description('The return path.')),
      ]),
    }),
  ),
  v.description('Describes a route analysis.'),
)

export type RouteAnalysisSchema = v.InferOutput<typeof RouteAnalysisSchema>

export const GetRouteAnalysisResponseSchema = v.partial(
  v.object({
    RouteAnalysis: v.intersect([
      RouteAnalysisSchema,
      v.pipe(v.any(), v.description('The route analysis.')),
    ]),
  }),
)

export type GetRouteAnalysisResponseSchema = v.InferOutput<typeof GetRouteAnalysisResponseSchema>

export const GetSiteToSiteVpnAttachmentResponseSchema = v.partial(
  v.object({
    SiteToSiteVpnAttachment: v.intersect([
      SiteToSiteVpnAttachmentSchema,
      v.pipe(v.any(), v.description('Describes the site-to-site attachment.')),
    ]),
  }),
)

export type GetSiteToSiteVpnAttachmentResponseSchema = v.InferOutput<
  typeof GetSiteToSiteVpnAttachmentResponseSchema
>

export const SiteListSchema = v.array(SiteSchema)

export type SiteListSchema = v.InferOutput<typeof SiteListSchema>

export const GetSitesResponseSchema = v.partial(
  v.object({
    Sites: v.intersect([SiteListSchema, v.pipe(v.any(), v.description('The sites.'))]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetSitesResponseSchema = v.InferOutput<typeof GetSitesResponseSchema>

export const TransitGatewayConnectPeerAssociationListSchema = v.array(
  TransitGatewayConnectPeerAssociationSchema,
)

export type TransitGatewayConnectPeerAssociationListSchema = v.InferOutput<
  typeof TransitGatewayConnectPeerAssociationListSchema
>

export const GetTransitGatewayConnectPeerAssociationsResponseSchema = v.partial(
  v.object({
    TransitGatewayConnectPeerAssociations: v.intersect([
      TransitGatewayConnectPeerAssociationListSchema,
      v.pipe(
        v.any(),
        v.description('Information about the transit gateway Connect peer associations.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to use for the next page of results.')),
    ]),
  }),
)

export type GetTransitGatewayConnectPeerAssociationsResponseSchema = v.InferOutput<
  typeof GetTransitGatewayConnectPeerAssociationsResponseSchema
>

export const GetTransitGatewayPeeringResponseSchema = v.partial(
  v.object({
    TransitGatewayPeering: v.intersect([
      TransitGatewayPeeringSchema,
      v.pipe(v.any(), v.description('Returns information about a transit gateway peering. ')),
    ]),
  }),
)

export type GetTransitGatewayPeeringResponseSchema = v.InferOutput<
  typeof GetTransitGatewayPeeringResponseSchema
>

export const TransitGatewayRegistrationListSchema = v.array(TransitGatewayRegistrationSchema)

export type TransitGatewayRegistrationListSchema = v.InferOutput<
  typeof TransitGatewayRegistrationListSchema
>

export const GetTransitGatewayRegistrationsResponseSchema = v.partial(
  v.object({
    TransitGatewayRegistrations: v.intersect([
      TransitGatewayRegistrationListSchema,
      v.pipe(v.any(), v.description('The transit gateway registrations.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type GetTransitGatewayRegistrationsResponseSchema = v.InferOutput<
  typeof GetTransitGatewayRegistrationsResponseSchema
>

export const GetTransitGatewayRouteTableAttachmentResponseSchema = v.partial(
  v.object({
    TransitGatewayRouteTableAttachment: v.intersect([
      TransitGatewayRouteTableAttachmentSchema,
      v.pipe(
        v.any(),
        v.description('Returns information about the transit gateway route table attachment.'),
      ),
    ]),
  }),
)

export type GetTransitGatewayRouteTableAttachmentResponseSchema = v.InferOutput<
  typeof GetTransitGatewayRouteTableAttachmentResponseSchema
>

export const GetVpcAttachmentResponseSchema = v.partial(
  v.object({
    VpcAttachment: v.intersect([
      VpcAttachmentSchema,
      v.pipe(v.any(), v.description('Returns details about a VPC attachment.')),
    ]),
  }),
)

export type GetVpcAttachmentResponseSchema = v.InferOutput<typeof GetVpcAttachmentResponseSchema>

export const AttachmentListSchema = v.array(AttachmentSchema)

export type AttachmentListSchema = v.InferOutput<typeof AttachmentListSchema>

export const ListAttachmentsResponseSchema = v.partial(
  v.object({
    Attachments: v.intersect([
      AttachmentListSchema,
      v.pipe(v.any(), v.description('Describes the list of attachments.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListAttachmentsResponseSchema = v.InferOutput<typeof ListAttachmentsResponseSchema>

export const ConnectPeerSummarySchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      ConnectAttachmentId: v.intersect([
        AttachmentIdSchema,
        v.pipe(v.any(), v.description('The ID of a Connect peer attachment.')),
      ]),
      ConnectPeerId: v.intersect([
        ConnectPeerIdSchema,
        v.pipe(v.any(), v.description('The ID of a Connect peer.')),
      ]),
      EdgeLocation: v.intersect([
        ExternalRegionCodeSchema,
        v.pipe(v.any(), v.description('The Region where the edge is located.')),
      ]),
      ConnectPeerState: v.intersect([
        ConnectPeerStateSchema,
        v.pipe(v.any(), v.description('The state of a Connect peer.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when a Connect peer was created.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The list of key-value tags associated with the Connect peer summary.'),
        ),
      ]),
    }),
  ),
  v.description('Summary description of a Connect peer.'),
)

export type ConnectPeerSummarySchema = v.InferOutput<typeof ConnectPeerSummarySchema>

export const ConnectPeerSummaryListSchema = v.array(ConnectPeerSummarySchema)

export type ConnectPeerSummaryListSchema = v.InferOutput<typeof ConnectPeerSummaryListSchema>

export const ListConnectPeersResponseSchema = v.partial(
  v.object({
    ConnectPeers: v.intersect([
      ConnectPeerSummaryListSchema,
      v.pipe(v.any(), v.description('Describes the Connect peers.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListConnectPeersResponseSchema = v.InferOutput<typeof ListConnectPeersResponseSchema>

export const CoreNetworkPolicyVersionSchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      PolicyVersionId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The ID of the policy version.')),
      ]),
      Alias: v.intersect([
        CoreNetworkPolicyAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether a core network policy is the current policy or the most recently submitted policy.',
          ),
        ),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of a core network policy version.')),
      ]),
      CreatedAt: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when a core network policy version was created.'),
        ),
      ]),
      ChangeSetState: v.intersect([
        ChangeSetStateSchema,
        v.pipe(v.any(), v.description('The status of the policy version change set.')),
      ]),
    }),
  ),
  v.description('Describes a core network policy version.'),
)

export type CoreNetworkPolicyVersionSchema = v.InferOutput<typeof CoreNetworkPolicyVersionSchema>

export const CoreNetworkPolicyVersionListSchema = v.array(CoreNetworkPolicyVersionSchema)

export type CoreNetworkPolicyVersionListSchema = v.InferOutput<
  typeof CoreNetworkPolicyVersionListSchema
>

export const ListCoreNetworkPolicyVersionsResponseSchema = v.partial(
  v.object({
    CoreNetworkPolicyVersions: v.intersect([
      CoreNetworkPolicyVersionListSchema,
      v.pipe(v.any(), v.description('Describes core network policy versions.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListCoreNetworkPolicyVersionsResponseSchema = v.InferOutput<
  typeof ListCoreNetworkPolicyVersionsResponseSchema
>

export const CoreNetworkSummarySchema = v.pipe(
  v.partial(
    v.object({
      CoreNetworkId: v.intersect([
        CoreNetworkIdSchema,
        v.pipe(v.any(), v.description('The ID of a core network.')),
      ]),
      CoreNetworkArn: v.intersect([
        CoreNetworkArnSchema,
        v.pipe(v.any(), v.description('a core network ARN.')),
      ]),
      GlobalNetworkId: v.intersect([
        GlobalNetworkIdSchema,
        v.pipe(v.any(), v.description('The global network ID.')),
      ]),
      OwnerAccountId: v.intersect([
        AWSAccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account owner.')),
      ]),
      State: v.intersect([
        CoreNetworkStateSchema,
        v.pipe(v.any(), v.description('The state of a core network.')),
      ]),
      Description: v.intersect([
        ConstrainedStringSchema,
        v.pipe(v.any(), v.description('The description of a core network.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('The key-value tags associated with a core network summary.'),
        ),
      ]),
    }),
  ),
  v.description('Returns summary information about a core network.'),
)

export type CoreNetworkSummarySchema = v.InferOutput<typeof CoreNetworkSummarySchema>

export const CoreNetworkSummaryListSchema = v.array(CoreNetworkSummarySchema)

export type CoreNetworkSummaryListSchema = v.InferOutput<typeof CoreNetworkSummaryListSchema>

export const ListCoreNetworksResponseSchema = v.partial(
  v.object({
    CoreNetworks: v.intersect([
      CoreNetworkSummaryListSchema,
      v.pipe(v.any(), v.description('Describes the list of core networks.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListCoreNetworksResponseSchema = v.InferOutput<typeof ListCoreNetworksResponseSchema>

export const OrganizationIdSchema = v.pipe(
  v.string(),
  v.regex(/^o-([0-9a-f]{8,17})$/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type OrganizationIdSchema = v.InferOutput<typeof OrganizationIdSchema>

export const OrganizationAwsServiceAccessStatusSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type OrganizationAwsServiceAccessStatusSchema = v.InferOutput<
  typeof OrganizationAwsServiceAccessStatusSchema
>

export const SLRDeploymentStatusSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))

export type SLRDeploymentStatusSchema = v.InferOutput<typeof SLRDeploymentStatusSchema>

export const AccountIdSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const AccountStatusSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of an account within the Amazon Web Services Organization.'),
        ),
      ]),
      SLRDeploymentStatus: v.intersect([
        SLRDeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of SLR deployment for the account.')),
      ]),
    }),
  ),
  v.description(
    'Describes the current status of an account within an Amazon Web Services Organization, including service-linked roles (SLRs).',
  ),
)

export type AccountStatusSchema = v.InferOutput<typeof AccountStatusSchema>

export const AccountStatusListSchema = v.array(AccountStatusSchema)

export type AccountStatusListSchema = v.InferOutput<typeof AccountStatusListSchema>

export const OrganizationStatusSchema = v.pipe(
  v.partial(
    v.object({
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description('The ID of an Amazon Web Services Organization.')),
      ]),
      OrganizationAwsServiceAccessStatus: v.intersect([
        OrganizationAwsServiceAccessStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the organization's AWS service access. This will be <code>ENABLED</code> or <code>DISABLED</code>.",
          ),
        ),
      ]),
      SLRDeploymentStatus: v.intersect([
        SLRDeploymentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the SLR deployment for the account. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.',
          ),
        ),
      ]),
      AccountStatusList: v.intersect([
        AccountStatusListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current service-linked role (SLR) deployment status for an Amazon Web Services Organization's accounts. This will be either <code>SUCCEEDED</code> or <code>IN_PROGRESS</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The status of an Amazon Web Services Organization and the accounts within that organization.',
  ),
)

export type OrganizationStatusSchema = v.InferOutput<typeof OrganizationStatusSchema>

export const ListOrganizationServiceAccessStatusResponseSchema = v.partial(
  v.object({
    OrganizationStatus: v.intersect([
      OrganizationStatusSchema,
      v.pipe(v.any(), v.description('Displays the status of an Amazon Web Services Organization.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListOrganizationServiceAccessStatusResponseSchema = v.InferOutput<
  typeof ListOrganizationServiceAccessStatusResponseSchema
>

export const PeeringListSchema = v.array(PeeringSchema)

export type PeeringListSchema = v.InferOutput<typeof PeeringListSchema>

export const ListPeeringsResponseSchema = v.partial(
  v.object({
    Peerings: v.intersect([
      PeeringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lists the transit gateway peerings for the <code>ListPeerings</code> request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  }),
)

export type ListPeeringsResponseSchema = v.InferOutput<typeof ListPeeringsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    TagList: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The list of tags.'))]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const PutCoreNetworkPolicyResponseSchema = v.partial(
  v.object({
    CoreNetworkPolicy: v.intersect([
      CoreNetworkPolicySchema,
      v.pipe(v.any(), v.description('Describes the changed core network policy.')),
    ]),
  }),
)

export type PutCoreNetworkPolicyResponseSchema = v.InferOutput<
  typeof PutCoreNetworkPolicyResponseSchema
>

export const PutResourcePolicyResponseSchema = v.partial(v.object({}))

export type PutResourcePolicyResponseSchema = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const RegisterTransitGatewayResponseSchema = v.partial(
  v.object({
    TransitGatewayRegistration: v.intersect([
      TransitGatewayRegistrationSchema,
      v.pipe(v.any(), v.description('Information about the transit gateway registration.')),
    ]),
  }),
)

export type RegisterTransitGatewayResponseSchema = v.InferOutput<
  typeof RegisterTransitGatewayResponseSchema
>

export const RejectAttachmentResponseSchema = v.partial(
  v.object({
    Attachment: v.intersect([
      AttachmentSchema,
      v.pipe(v.any(), v.description('Describes the rejected attachment request.')),
    ]),
  }),
)

export type RejectAttachmentResponseSchema = v.InferOutput<typeof RejectAttachmentResponseSchema>

export const RestoreCoreNetworkPolicyVersionResponseSchema = v.partial(
  v.object({
    CoreNetworkPolicy: v.intersect([
      CoreNetworkPolicySchema,
      v.pipe(v.any(), v.description('Describes the restored core network policy.')),
    ]),
  }),
)

export type RestoreCoreNetworkPolicyVersionResponseSchema = v.InferOutput<
  typeof RestoreCoreNetworkPolicyVersionResponseSchema
>

export const StartOrganizationServiceAccessUpdateResponseSchema = v.partial(
  v.object({
    OrganizationStatus: v.intersect([
      OrganizationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the service access update request for an Amazon Web Services Organization.',
        ),
      ),
    ]),
  }),
)

export type StartOrganizationServiceAccessUpdateResponseSchema = v.InferOutput<
  typeof StartOrganizationServiceAccessUpdateResponseSchema
>

export const StartRouteAnalysisResponseSchema = v.partial(
  v.object({
    RouteAnalysis: v.intersect([
      RouteAnalysisSchema,
      v.pipe(v.any(), v.description('The route analysis.')),
    ]),
  }),
)

export type StartRouteAnalysisResponseSchema = v.InferOutput<
  typeof StartRouteAnalysisResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateConnectionResponseSchema = v.partial(
  v.object({
    Connection: v.intersect([
      ConnectionSchema,
      v.pipe(v.any(), v.description('Information about the connection.')),
    ]),
  }),
)

export type UpdateConnectionResponseSchema = v.InferOutput<typeof UpdateConnectionResponseSchema>

export const UpdateCoreNetworkResponseSchema = v.partial(
  v.object({
    CoreNetwork: v.intersect([
      CoreNetworkSchema,
      v.pipe(v.any(), v.description('Returns information about a core network update.')),
    ]),
  }),
)

export type UpdateCoreNetworkResponseSchema = v.InferOutput<typeof UpdateCoreNetworkResponseSchema>

export const UpdateDeviceResponseSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(v.any(), v.description('Information about the device.')),
    ]),
  }),
)

export type UpdateDeviceResponseSchema = v.InferOutput<typeof UpdateDeviceResponseSchema>

export const UpdateGlobalNetworkResponseSchema = v.partial(
  v.object({
    GlobalNetwork: v.intersect([
      GlobalNetworkSchema,
      v.pipe(v.any(), v.description('Information about the global network object.')),
    ]),
  }),
)

export type UpdateGlobalNetworkResponseSchema = v.InferOutput<
  typeof UpdateGlobalNetworkResponseSchema
>

export const UpdateLinkResponseSchema = v.partial(
  v.object({
    Link: v.intersect([LinkSchema, v.pipe(v.any(), v.description('Information about the link.'))]),
  }),
)

export type UpdateLinkResponseSchema = v.InferOutput<typeof UpdateLinkResponseSchema>

export const UpdateNetworkResourceMetadataResponseSchema = v.partial(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the resource.')),
    ]),
    Metadata: v.intersect([
      NetworkResourceMetadataMapSchema,
      v.pipe(v.any(), v.description('The updated resource metadata.')),
    ]),
  }),
)

export type UpdateNetworkResourceMetadataResponseSchema = v.InferOutput<
  typeof UpdateNetworkResourceMetadataResponseSchema
>

export const UpdateSiteResponseSchema = v.partial(
  v.object({
    Site: v.intersect([SiteSchema, v.pipe(v.any(), v.description('Information about the site.'))]),
  }),
)

export type UpdateSiteResponseSchema = v.InferOutput<typeof UpdateSiteResponseSchema>

export const UpdateVpcAttachmentResponseSchema = v.partial(
  v.object({
    VpcAttachment: v.intersect([
      VpcAttachmentSchema,
      v.pipe(v.any(), v.description('Describes the updated VPC attachment.')),
    ]),
  }),
)

export type UpdateVpcAttachmentResponseSchema = v.InferOutput<
  typeof UpdateVpcAttachmentResponseSchema
>

export const AcceptAttachmentRequestSchema = v.partial(v.object({}))

export type AcceptAttachmentRequestSchema = v.InferOutput<typeof AcceptAttachmentRequestSchema>

export const ActionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50))

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const AssociateConnectPeerRequestSchema = v.object({
  ConnectPeerId: v.intersect([
    ConnectPeerIdSchema,
    v.pipe(v.any(), v.description('The ID of the Connect peer.')),
  ]),
  DeviceId: v.intersect([DeviceIdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
  LinkId: v.optional(
    v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
  ),
})

export type AssociateConnectPeerRequestSchema = v.InferOutput<
  typeof AssociateConnectPeerRequestSchema
>

export const AssociateCustomerGatewayRequestSchema = v.object({
  CustomerGatewayArn: v.intersect([
    CustomerGatewayArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the customer gateway.')),
  ]),
  DeviceId: v.intersect([DeviceIdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
  LinkId: v.optional(
    v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
  ),
})

export type AssociateCustomerGatewayRequestSchema = v.InferOutput<
  typeof AssociateCustomerGatewayRequestSchema
>

export const AssociateLinkRequestSchema = v.object({
  DeviceId: v.intersect([DeviceIdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
  LinkId: v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
})

export type AssociateLinkRequestSchema = v.InferOutput<typeof AssociateLinkRequestSchema>

export const AssociateTransitGatewayConnectPeerRequestSchema = v.object({
  TransitGatewayConnectPeerArn: v.intersect([
    TransitGatewayConnectPeerArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Connect peer.')),
  ]),
  DeviceId: v.intersect([DeviceIdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
  LinkId: v.optional(
    v.intersect([LinkIdSchema, v.pipe(v.any(), v.description('The ID of the link.'))]),
  ),
})

export type AssociateTransitGatewayConnectPeerRequestSchema = v.InferOutput<
  typeof AssociateTransitGatewayConnectPeerRequestSchema
>

export const BgpOptionsSchema = v.pipe(
  v.partial(
    v.object({
      PeerAsn: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The Peer ASN of the BGP.')),
      ]),
    }),
  ),
  v.description('Describes the BGP options.'),
)

export type BgpOptionsSchema = v.InferOutput<typeof BgpOptionsSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const ConnectPeerIdListSchema = v.array(ConnectPeerIdSchema)

export type ConnectPeerIdListSchema = v.InferOutput<typeof ConnectPeerIdListSchema>

export const ConnectionIdListSchema = v.array(ConnectionIdSchema)

export type ConnectionIdListSchema = v.InferOutput<typeof ConnectionIdListSchema>

export const CreateConnectAttachmentRequestSchema = v.object({
  CoreNetworkId: v.intersect([
    CoreNetworkIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of a core network where you want to create the attachment. '),
    ),
  ]),
  EdgeLocation: v.intersect([
    ExternalRegionCodeSchema,
    v.pipe(v.any(), v.description('The Region where the edge is located.')),
  ]),
  TransportAttachmentId: v.intersect([
    AttachmentIdSchema,
    v.pipe(v.any(), v.description('The ID of the attachment between the two connections.')),
  ]),
  Options: v.intersect([
    ConnectAttachmentOptionsSchema,
    v.pipe(v.any(), v.description('Options for creating an attachment.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateConnectAttachmentRequestSchema = v.InferOutput<
  typeof CreateConnectAttachmentRequestSchema
>

export const CreateConnectPeerRequestSchema = v.object({
  ConnectAttachmentId: v.intersect([
    AttachmentIdSchema,
    v.pipe(v.any(), v.description('The ID of the connection attachment.')),
  ]),
  CoreNetworkAddress: v.optional(
    v.intersect([
      IPAddressSchema,
      v.pipe(v.any(), v.description('A Connect peer core network address.')),
    ]),
  ),
  PeerAddress: v.intersect([
    IPAddressSchema,
    v.pipe(v.any(), v.description('The Connect peer address.')),
  ]),
  BgpOptions: v.optional(
    v.intersect([
      BgpOptionsSchema,
      v.pipe(v.any(), v.description('The Connect peer BGP options.')),
    ]),
  ),
  InsideCidrBlocks: v.intersect([
    ConstrainedStringListSchema,
    v.pipe(v.any(), v.description('The inside IP addresses used for BGP peering.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the peer request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateConnectPeerRequestSchema = v.InferOutput<typeof CreateConnectPeerRequestSchema>

export const CreateConnectionRequestSchema = v.object({
  DeviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(v.any(), v.description('The ID of the first device in the connection.')),
  ]),
  ConnectedDeviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(v.any(), v.description('The ID of the second device in the connection.')),
  ]),
  LinkId: v.optional(
    v.intersect([
      LinkIdSchema,
      v.pipe(v.any(), v.description('The ID of the link for the first device.')),
    ]),
  ),
  ConnectedLinkId: v.optional(
    v.intersect([
      LinkIdSchema,
      v.pipe(v.any(), v.description('The ID of the link for the second device.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
    ]),
  ),
})

export type CreateConnectionRequestSchema = v.InferOutput<typeof CreateConnectionRequestSchema>

export const CreateCoreNetworkRequestSchema = v.object({
  GlobalNetworkId: v.intersect([
    GlobalNetworkIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the global network that a core network will be a part of. '),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(v.any(), v.description('The description of a core network.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Key-value tags associated with a core network request.')),
    ]),
  ),
  PolicyDocument: v.optional(
    v.intersect([
      CoreNetworkPolicyDocumentSchema,
      v.pipe(v.any(), v.description('The policy document for creating a core network.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with a core network request.')),
    ]),
  ),
})

export type CreateCoreNetworkRequestSchema = v.InferOutput<typeof CreateCoreNetworkRequestSchema>

export const CreateDeviceRequestSchema = v.partial(
  v.object({
    AWSLocation: v.intersect([
      AWSLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        ),
      ),
    ]),
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      ConstrainedStringSchema,
      v.pipe(v.any(), v.description('The type of the device.')),
    ]),
    Vendor: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    Model: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    SerialNumber: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The location of the device.')),
    ]),
    SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
    ]),
  }),
)

export type CreateDeviceRequestSchema = v.InferOutput<typeof CreateDeviceRequestSchema>

export const CreateGlobalNetworkRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
    ]),
  }),
)

export type CreateGlobalNetworkRequestSchema = v.InferOutput<
  typeof CreateGlobalNetworkRequestSchema
>

export const CreateLinkRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
  ),
  Type: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        ),
      ),
    ]),
  ),
  Bandwidth: v.intersect([
    BandwidthSchema,
    v.pipe(v.any(), v.description(' The upload speed and download speed in Mbps. ')),
  ]),
  Provider: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
        ),
      ),
    ]),
  ),
  SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
    ]),
  ),
})

export type CreateLinkRequestSchema = v.InferOutput<typeof CreateLinkRequestSchema>

export const CreateSiteRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The site location. This information is used for visualization in the Network Manager console. If you specify the address, the latitude and longitude are automatically calculated.</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to apply to the resource during creation.')),
    ]),
  }),
)

export type CreateSiteRequestSchema = v.InferOutput<typeof CreateSiteRequestSchema>

export const CreateSiteToSiteVpnAttachmentRequestSchema = v.object({
  CoreNetworkId: v.intersect([
    CoreNetworkIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The ID of a core network where you're creating a site-to-site VPN attachment.",
      ),
    ),
  ]),
  VpnConnectionArn: v.intersect([
    VpnConnectionArnSchema,
    v.pipe(v.any(), v.description('The ARN identifying the VPN attachment.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags associated with the request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateSiteToSiteVpnAttachmentRequestSchema = v.InferOutput<
  typeof CreateSiteToSiteVpnAttachmentRequestSchema
>

export const CreateTransitGatewayPeeringRequestSchema = v.object({
  CoreNetworkId: v.intersect([
    CoreNetworkIdSchema,
    v.pipe(v.any(), v.description('The ID of a core network.')),
  ]),
  TransitGatewayArn: v.intersect([
    TransitGatewayArnSchema,
    v.pipe(v.any(), v.description('The ARN of the transit gateway for the peering request.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateTransitGatewayPeeringRequestSchema = v.InferOutput<
  typeof CreateTransitGatewayPeeringRequestSchema
>

export const CreateTransitGatewayRouteTableAttachmentRequestSchema = v.object({
  PeeringId: v.intersect([
    PeeringIdSchema,
    v.pipe(v.any(), v.description('The ID of the peer for the ')),
  ]),
  TransitGatewayRouteTableArn: v.intersect([
    TransitGatewayRouteTableArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of key-value tags associated with the request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateTransitGatewayRouteTableAttachmentRequestSchema = v.InferOutput<
  typeof CreateTransitGatewayRouteTableAttachmentRequestSchema
>

export const VpcArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type VpcArnSchema = v.InferOutput<typeof VpcArnSchema>

export const CreateVpcAttachmentRequestSchema = v.object({
  CoreNetworkId: v.intersect([
    CoreNetworkIdSchema,
    v.pipe(v.any(), v.description('The ID of a core network for the VPC attachment.')),
  ]),
  VpcArn: v.intersect([VpcArnSchema, v.pipe(v.any(), v.description('The ARN of the VPC.'))]),
  SubnetArns: v.intersect([
    SubnetArnListSchema,
    v.pipe(v.any(), v.description('The subnet ARN of the VPC attachment.')),
  ]),
  Options: v.optional(
    v.intersect([
      VpcOptionsSchema,
      v.pipe(v.any(), v.description('Options for the VPC attachment.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The key-value tags associated with the request.')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type CreateVpcAttachmentRequestSchema = v.InferOutput<
  typeof CreateVpcAttachmentRequestSchema
>

export const CustomerGatewayArnListSchema = v.array(CustomerGatewayArnSchema)

export type CustomerGatewayArnListSchema = v.InferOutput<typeof CustomerGatewayArnListSchema>

export const DeleteAttachmentRequestSchema = v.partial(v.object({}))

export type DeleteAttachmentRequestSchema = v.InferOutput<typeof DeleteAttachmentRequestSchema>

export const DeleteConnectPeerRequestSchema = v.partial(v.object({}))

export type DeleteConnectPeerRequestSchema = v.InferOutput<typeof DeleteConnectPeerRequestSchema>

export const DeleteConnectionRequestSchema = v.partial(v.object({}))

export type DeleteConnectionRequestSchema = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const DeleteCoreNetworkPolicyVersionRequestSchema = v.partial(v.object({}))

export type DeleteCoreNetworkPolicyVersionRequestSchema = v.InferOutput<
  typeof DeleteCoreNetworkPolicyVersionRequestSchema
>

export const DeleteCoreNetworkRequestSchema = v.partial(v.object({}))

export type DeleteCoreNetworkRequestSchema = v.InferOutput<typeof DeleteCoreNetworkRequestSchema>

export const DeleteDeviceRequestSchema = v.partial(v.object({}))

export type DeleteDeviceRequestSchema = v.InferOutput<typeof DeleteDeviceRequestSchema>

export const DeleteGlobalNetworkRequestSchema = v.partial(v.object({}))

export type DeleteGlobalNetworkRequestSchema = v.InferOutput<
  typeof DeleteGlobalNetworkRequestSchema
>

export const DeleteLinkRequestSchema = v.partial(v.object({}))

export type DeleteLinkRequestSchema = v.InferOutput<typeof DeleteLinkRequestSchema>

export const DeletePeeringRequestSchema = v.partial(v.object({}))

export type DeletePeeringRequestSchema = v.InferOutput<typeof DeletePeeringRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.partial(v.object({}))

export type DeleteResourcePolicyRequestSchema = v.InferOutput<
  typeof DeleteResourcePolicyRequestSchema
>

export const DeleteSiteRequestSchema = v.partial(v.object({}))

export type DeleteSiteRequestSchema = v.InferOutput<typeof DeleteSiteRequestSchema>

export const DeregisterTransitGatewayRequestSchema = v.partial(v.object({}))

export type DeregisterTransitGatewayRequestSchema = v.InferOutput<
  typeof DeregisterTransitGatewayRequestSchema
>

export const GlobalNetworkIdListSchema = v.array(GlobalNetworkIdSchema)

export type GlobalNetworkIdListSchema = v.InferOutput<typeof GlobalNetworkIdListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeGlobalNetworksRequestSchema = v.partial(v.object({}))

export type DescribeGlobalNetworksRequestSchema = v.InferOutput<
  typeof DescribeGlobalNetworksRequestSchema
>

export const DeviceIdListSchema = v.array(DeviceIdSchema)

export type DeviceIdListSchema = v.InferOutput<typeof DeviceIdListSchema>

export const DisassociateConnectPeerRequestSchema = v.partial(v.object({}))

export type DisassociateConnectPeerRequestSchema = v.InferOutput<
  typeof DisassociateConnectPeerRequestSchema
>

export const DisassociateCustomerGatewayRequestSchema = v.partial(v.object({}))

export type DisassociateCustomerGatewayRequestSchema = v.InferOutput<
  typeof DisassociateCustomerGatewayRequestSchema
>

export const DisassociateLinkRequestSchema = v.partial(v.object({}))

export type DisassociateLinkRequestSchema = v.InferOutput<typeof DisassociateLinkRequestSchema>

export const DisassociateTransitGatewayConnectPeerRequestSchema = v.partial(v.object({}))

export type DisassociateTransitGatewayConnectPeerRequestSchema = v.InferOutput<
  typeof DisassociateTransitGatewayConnectPeerRequestSchema
>

export const ExecuteCoreNetworkChangeSetRequestSchema = v.partial(v.object({}))

export type ExecuteCoreNetworkChangeSetRequestSchema = v.InferOutput<
  typeof ExecuteCoreNetworkChangeSetRequestSchema
>

export const FilterMapSchema = v.record(v.string(), FilterValuesSchema)

export type FilterMapSchema = v.InferOutput<typeof FilterMapSchema>

export const FilterNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z\.-]*$/),
  v.maxCodePoints(128),
)

export type FilterNameSchema = v.InferOutput<typeof FilterNameSchema>

export const GetConnectAttachmentRequestSchema = v.partial(v.object({}))

export type GetConnectAttachmentRequestSchema = v.InferOutput<
  typeof GetConnectAttachmentRequestSchema
>

export const GetConnectPeerAssociationsRequestSchema = v.partial(v.object({}))

export type GetConnectPeerAssociationsRequestSchema = v.InferOutput<
  typeof GetConnectPeerAssociationsRequestSchema
>

export const GetConnectPeerRequestSchema = v.partial(v.object({}))

export type GetConnectPeerRequestSchema = v.InferOutput<typeof GetConnectPeerRequestSchema>

export const GetConnectionsRequestSchema = v.partial(v.object({}))

export type GetConnectionsRequestSchema = v.InferOutput<typeof GetConnectionsRequestSchema>

export const GetCoreNetworkChangeEventsRequestSchema = v.partial(v.object({}))

export type GetCoreNetworkChangeEventsRequestSchema = v.InferOutput<
  typeof GetCoreNetworkChangeEventsRequestSchema
>

export const GetCoreNetworkChangeSetRequestSchema = v.partial(v.object({}))

export type GetCoreNetworkChangeSetRequestSchema = v.InferOutput<
  typeof GetCoreNetworkChangeSetRequestSchema
>

export const GetCoreNetworkPolicyRequestSchema = v.partial(v.object({}))

export type GetCoreNetworkPolicyRequestSchema = v.InferOutput<
  typeof GetCoreNetworkPolicyRequestSchema
>

export const GetCoreNetworkRequestSchema = v.partial(v.object({}))

export type GetCoreNetworkRequestSchema = v.InferOutput<typeof GetCoreNetworkRequestSchema>

export const GetCustomerGatewayAssociationsRequestSchema = v.partial(v.object({}))

export type GetCustomerGatewayAssociationsRequestSchema = v.InferOutput<
  typeof GetCustomerGatewayAssociationsRequestSchema
>

export const GetDevicesRequestSchema = v.partial(v.object({}))

export type GetDevicesRequestSchema = v.InferOutput<typeof GetDevicesRequestSchema>

export const GetLinkAssociationsRequestSchema = v.partial(v.object({}))

export type GetLinkAssociationsRequestSchema = v.InferOutput<
  typeof GetLinkAssociationsRequestSchema
>

export const LinkIdListSchema = v.array(LinkIdSchema)

export type LinkIdListSchema = v.InferOutput<typeof LinkIdListSchema>

export const GetLinksRequestSchema = v.partial(v.object({}))

export type GetLinksRequestSchema = v.InferOutput<typeof GetLinksRequestSchema>

export const GetNetworkResourceCountsRequestSchema = v.partial(v.object({}))

export type GetNetworkResourceCountsRequestSchema = v.InferOutput<
  typeof GetNetworkResourceCountsRequestSchema
>

export const GetNetworkResourceRelationshipsRequestSchema = v.partial(v.object({}))

export type GetNetworkResourceRelationshipsRequestSchema = v.InferOutput<
  typeof GetNetworkResourceRelationshipsRequestSchema
>

export const GetNetworkResourcesRequestSchema = v.partial(v.object({}))

export type GetNetworkResourcesRequestSchema = v.InferOutput<
  typeof GetNetworkResourcesRequestSchema
>

export const RouteTableIdentifierSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayRouteTableArn: v.intersect([
        TransitGatewayRouteTableArnSchema,
        v.pipe(v.any(), v.description('The ARN of the transit gateway route table.')),
      ]),
      CoreNetworkSegmentEdge: v.intersect([
        CoreNetworkSegmentEdgeIdentifierSchema,
        v.pipe(v.any(), v.description('The segment edge in a core network.')),
      ]),
    }),
  ),
  v.description('Describes a route table.'),
)

export type RouteTableIdentifierSchema = v.InferOutput<typeof RouteTableIdentifierSchema>

export const RouteStateListSchema = v.array(RouteStateSchema)

export type RouteStateListSchema = v.InferOutput<typeof RouteStateListSchema>

export const RouteTypeListSchema = v.array(RouteTypeSchema)

export type RouteTypeListSchema = v.InferOutput<typeof RouteTypeListSchema>

export const GetNetworkRoutesRequestSchema = v.object({
  RouteTableIdentifier: v.intersect([
    RouteTableIdentifierSchema,
    v.pipe(v.any(), v.description('The ID of the route table.')),
  ]),
  ExactCidrMatches: v.optional(
    v.intersect([
      ConstrainedStringListSchema,
      v.pipe(v.any(), v.description('An exact CIDR block.')),
    ]),
  ),
  LongestPrefixMatches: v.optional(
    v.intersect([
      ConstrainedStringListSchema,
      v.pipe(
        v.any(),
        v.description('The most specific route that matches the traffic (longest prefix match).'),
      ),
    ]),
  ),
  SubnetOfMatches: v.optional(
    v.intersect([
      ConstrainedStringListSchema,
      v.pipe(
        v.any(),
        v.description('The routes with a subnet that match the specified CIDR filter.'),
      ),
    ]),
  ),
  SupernetOfMatches: v.optional(
    v.intersect([
      ConstrainedStringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
        ),
      ),
    ]),
  ),
  PrefixListIds: v.optional(
    v.intersect([
      ConstrainedStringListSchema,
      v.pipe(v.any(), v.description('The IDs of the prefix lists.')),
    ]),
  ),
  States: v.optional(
    v.intersect([RouteStateListSchema, v.pipe(v.any(), v.description('The route states.'))]),
  ),
  Types: v.optional(
    v.intersect([RouteTypeListSchema, v.pipe(v.any(), v.description('The route types.'))]),
  ),
  DestinationFilters: v.optional(
    v.intersect([
      FilterMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
        ),
      ),
    ]),
  ),
})

export type GetNetworkRoutesRequestSchema = v.InferOutput<typeof GetNetworkRoutesRequestSchema>

export const GetNetworkTelemetryRequestSchema = v.partial(v.object({}))

export type GetNetworkTelemetryRequestSchema = v.InferOutput<
  typeof GetNetworkTelemetryRequestSchema
>

export const GetResourcePolicyRequestSchema = v.partial(v.object({}))

export type GetResourcePolicyRequestSchema = v.InferOutput<typeof GetResourcePolicyRequestSchema>

export const GetRouteAnalysisRequestSchema = v.partial(v.object({}))

export type GetRouteAnalysisRequestSchema = v.InferOutput<typeof GetRouteAnalysisRequestSchema>

export const GetSiteToSiteVpnAttachmentRequestSchema = v.partial(v.object({}))

export type GetSiteToSiteVpnAttachmentRequestSchema = v.InferOutput<
  typeof GetSiteToSiteVpnAttachmentRequestSchema
>

export const SiteIdListSchema = v.array(SiteIdSchema)

export type SiteIdListSchema = v.InferOutput<typeof SiteIdListSchema>

export const GetSitesRequestSchema = v.partial(v.object({}))

export type GetSitesRequestSchema = v.InferOutput<typeof GetSitesRequestSchema>

export const TransitGatewayConnectPeerArnListSchema = v.array(TransitGatewayConnectPeerArnSchema)

export type TransitGatewayConnectPeerArnListSchema = v.InferOutput<
  typeof TransitGatewayConnectPeerArnListSchema
>

export const GetTransitGatewayConnectPeerAssociationsRequestSchema = v.partial(v.object({}))

export type GetTransitGatewayConnectPeerAssociationsRequestSchema = v.InferOutput<
  typeof GetTransitGatewayConnectPeerAssociationsRequestSchema
>

export const GetTransitGatewayPeeringRequestSchema = v.partial(v.object({}))

export type GetTransitGatewayPeeringRequestSchema = v.InferOutput<
  typeof GetTransitGatewayPeeringRequestSchema
>

export const TransitGatewayArnListSchema = v.array(TransitGatewayArnSchema)

export type TransitGatewayArnListSchema = v.InferOutput<typeof TransitGatewayArnListSchema>

export const GetTransitGatewayRegistrationsRequestSchema = v.partial(v.object({}))

export type GetTransitGatewayRegistrationsRequestSchema = v.InferOutput<
  typeof GetTransitGatewayRegistrationsRequestSchema
>

export const GetTransitGatewayRouteTableAttachmentRequestSchema = v.partial(v.object({}))

export type GetTransitGatewayRouteTableAttachmentRequestSchema = v.InferOutput<
  typeof GetTransitGatewayRouteTableAttachmentRequestSchema
>

export const GetVpcAttachmentRequestSchema = v.partial(v.object({}))

export type GetVpcAttachmentRequestSchema = v.InferOutput<typeof GetVpcAttachmentRequestSchema>

export const ListAttachmentsRequestSchema = v.partial(v.object({}))

export type ListAttachmentsRequestSchema = v.InferOutput<typeof ListAttachmentsRequestSchema>

export const ListConnectPeersRequestSchema = v.partial(v.object({}))

export type ListConnectPeersRequestSchema = v.InferOutput<typeof ListConnectPeersRequestSchema>

export const ListCoreNetworkPolicyVersionsRequestSchema = v.partial(v.object({}))

export type ListCoreNetworkPolicyVersionsRequestSchema = v.InferOutput<
  typeof ListCoreNetworkPolicyVersionsRequestSchema
>

export const ListCoreNetworksRequestSchema = v.partial(v.object({}))

export type ListCoreNetworksRequestSchema = v.InferOutput<typeof ListCoreNetworksRequestSchema>

export const ListOrganizationServiceAccessStatusRequestSchema = v.partial(v.object({}))

export type ListOrganizationServiceAccessStatusRequestSchema = v.InferOutput<
  typeof ListOrganizationServiceAccessStatusRequestSchema
>

export const ListPeeringsRequestSchema = v.partial(v.object({}))

export type ListPeeringsRequestSchema = v.InferOutput<typeof ListPeeringsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const PutCoreNetworkPolicyRequestSchema = v.object({
  PolicyDocument: v.intersect([
    CoreNetworkPolicyDocumentSchema,
    v.pipe(v.any(), v.description('The policy document.')),
  ]),
  Description: v.optional(
    v.intersect([
      ConstrainedStringSchema,
      v.pipe(v.any(), v.description('a core network policy description.')),
    ]),
  ),
  LatestVersionId: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The ID of a core network policy. ')),
    ]),
  ),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  ),
})

export type PutCoreNetworkPolicyRequestSchema = v.InferOutput<
  typeof PutCoreNetworkPolicyRequestSchema
>

export const PutResourcePolicyRequestSchema = v.object({
  PolicyDocument: v.intersect([
    ResourcePolicyDocumentSchema,
    v.pipe(v.any(), v.description('The JSON resource policy document.')),
  ]),
})

export type PutResourcePolicyRequestSchema = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const ReasonContextKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(10000000),
)

export type ReasonContextKeySchema = v.InferOutput<typeof ReasonContextKeySchema>

export const RegisterTransitGatewayRequestSchema = v.object({
  TransitGatewayArn: v.intersect([
    TransitGatewayArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the transit gateway.')),
  ]),
})

export type RegisterTransitGatewayRequestSchema = v.InferOutput<
  typeof RegisterTransitGatewayRequestSchema
>

export const RejectAttachmentRequestSchema = v.partial(v.object({}))

export type RejectAttachmentRequestSchema = v.InferOutput<typeof RejectAttachmentRequestSchema>

export const RestoreCoreNetworkPolicyVersionRequestSchema = v.partial(v.object({}))

export type RestoreCoreNetworkPolicyVersionRequestSchema = v.InferOutput<
  typeof RestoreCoreNetworkPolicyVersionRequestSchema
>

export const RouteAnalysisEndpointOptionsSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      TransitGatewayAttachmentArn: v.intersect([
        TransitGatewayAttachmentArnSchema,
        v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
      ]),
      IpAddress: v.intersect([IPAddressSchema, v.pipe(v.any(), v.description('The IP address.'))]),
    }),
  ),
  v.description('Describes a source or a destination.'),
)

export type RouteAnalysisEndpointOptionsSpecificationSchema = v.InferOutput<
  typeof RouteAnalysisEndpointOptionsSpecificationSchema
>

export const StartOrganizationServiceAccessUpdateRequestSchema = v.object({
  Action: v.intersect([
    ActionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
      ),
    ),
  ]),
})

export type StartOrganizationServiceAccessUpdateRequestSchema = v.InferOutput<
  typeof StartOrganizationServiceAccessUpdateRequestSchema
>

export const StartRouteAnalysisRequestSchema = v.object({
  Source: v.intersect([
    RouteAnalysisEndpointOptionsSpecificationSchema,
    v.pipe(v.any(), v.description('The source from which traffic originates.')),
  ]),
  Destination: v.intersect([
    RouteAnalysisEndpointOptionsSpecificationSchema,
    v.pipe(v.any(), v.description('The destination.')),
  ]),
  IncludeReturnPath: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to analyze the return path. The default is <code>false</code>.',
        ),
      ),
    ]),
  ),
  UseMiddleboxes: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
        ),
      ),
    ]),
  ),
})

export type StartRouteAnalysisRequestSchema = v.InferOutput<typeof StartRouteAnalysisRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags to apply to the specified resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectionRequestSchema = v.partial(
  v.object({
    LinkId: v.intersect([
      LinkIdSchema,
      v.pipe(v.any(), v.description('The ID of the link for the first device in the connection.')),
    ]),
    ConnectedLinkId: v.intersect([
      LinkIdSchema,
      v.pipe(v.any(), v.description('The ID of the link for the second device in the connection.')),
    ]),
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateConnectionRequestSchema = v.InferOutput<typeof UpdateConnectionRequestSchema>

export const UpdateCoreNetworkRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(v.any(), v.description('The description of the update.')),
    ]),
  }),
)

export type UpdateCoreNetworkRequestSchema = v.InferOutput<typeof UpdateCoreNetworkRequestSchema>

export const UpdateDeviceRequestSchema = v.partial(
  v.object({
    AWSLocation: v.intersect([
      AWSLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services location of the device, if applicable. For an on-premises device, you can omit this parameter.',
        ),
      ),
    ]),
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      ConstrainedStringSchema,
      v.pipe(v.any(), v.description('The type of the device.')),
    ]),
    Vendor: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    Model: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    SerialNumber: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    Location: LocationSchema,
    SiteId: v.intersect([SiteIdSchema, v.pipe(v.any(), v.description('The ID of the site.'))]),
  }),
)

export type UpdateDeviceRequestSchema = v.InferOutput<typeof UpdateDeviceRequestSchema>

export const UpdateGlobalNetworkRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateGlobalNetworkRequestSchema = v.InferOutput<
  typeof UpdateGlobalNetworkRequestSchema
>

export const UpdateLinkRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
    Bandwidth: v.intersect([
      BandwidthSchema,
      v.pipe(v.any(), v.description('The upload and download speed in Mbps. ')),
    ]),
    Provider: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateLinkRequestSchema = v.InferOutput<typeof UpdateLinkRequestSchema>

export const UpdateNetworkResourceMetadataRequestSchema = v.object({
  Metadata: v.intersect([
    NetworkResourceMetadataMapSchema,
    v.pipe(v.any(), v.description('The resource metadata.')),
  ]),
})

export type UpdateNetworkResourceMetadataRequestSchema = v.InferOutput<
  typeof UpdateNetworkResourceMetadataRequestSchema
>

export const UpdateSiteRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      ConstrainedStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The site location:</p> <ul> <li> <p> <code>Address</code>: The physical address of the site.</p> </li> <li> <p> <code>Latitude</code>: The latitude of the site. </p> </li> <li> <p> <code>Longitude</code>: The longitude of the site.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type UpdateSiteRequestSchema = v.InferOutput<typeof UpdateSiteRequestSchema>

export const UpdateVpcAttachmentRequestSchema = v.partial(
  v.object({
    AddSubnetArns: v.intersect([
      SubnetArnListSchema,
      v.pipe(v.any(), v.description('Adds a subnet ARN to the VPC attachment.')),
    ]),
    RemoveSubnetArns: v.intersect([
      SubnetArnListSchema,
      v.pipe(v.any(), v.description('Removes a subnet ARN from the attachment.')),
    ]),
    Options: v.intersect([
      VpcOptionsSchema,
      v.pipe(v.any(), v.description('Additional options for updating the VPC attachment. ')),
    ]),
  }),
)

export type UpdateVpcAttachmentRequestSchema = v.InferOutput<
  typeof UpdateVpcAttachmentRequestSchema
>
