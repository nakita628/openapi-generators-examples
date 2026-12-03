import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AcceptAttachmentResponseSchema,
  AssociateConnectPeerResponseSchema,
  AssociateCustomerGatewayResponseSchema,
  AssociateLinkResponseSchema,
  AssociateTransitGatewayConnectPeerResponseSchema,
  BooleanSchema,
  ConnectPeerIdSchema,
  ConnectionIdSchema,
  ConstrainedStringSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  CreateConnectAttachmentResponseSchema,
  CreateConnectPeerResponseSchema,
  CreateConnectionResponseSchema,
  CreateCoreNetworkResponseSchema,
  CreateDeviceResponseSchema,
  CreateGlobalNetworkResponseSchema,
  CreateLinkResponseSchema,
  CreateSiteResponseSchema,
  CreateSiteToSiteVpnAttachmentResponseSchema,
  CreateTransitGatewayPeeringResponseSchema,
  CreateTransitGatewayRouteTableAttachmentResponseSchema,
  CreateVpcAttachmentResponseSchema,
  CustomerGatewayArnSchema,
  DeleteAttachmentResponseSchema,
  DeleteConnectPeerResponseSchema,
  DeleteConnectionResponseSchema,
  DeleteCoreNetworkPolicyVersionResponseSchema,
  DeleteCoreNetworkResponseSchema,
  DeleteDeviceResponseSchema,
  DeleteGlobalNetworkResponseSchema,
  DeleteLinkResponseSchema,
  DeletePeeringResponseSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteSiteResponseSchema,
  DeregisterTransitGatewayResponseSchema,
  DescribeGlobalNetworksResponseSchema,
  DeviceIdSchema,
  DisassociateConnectPeerResponseSchema,
  DisassociateCustomerGatewayResponseSchema,
  DisassociateLinkResponseSchema,
  DisassociateTransitGatewayConnectPeerResponseSchema,
  ExecuteCoreNetworkChangeSetResponseSchema,
  FilterValuesSchema,
  GetConnectAttachmentResponseSchema,
  GetConnectPeerAssociationsResponseSchema,
  GetConnectPeerResponseSchema,
  GetConnectionsResponseSchema,
  GetCoreNetworkChangeEventsResponseSchema,
  GetCoreNetworkChangeSetResponseSchema,
  GetCoreNetworkPolicyResponseSchema,
  GetCoreNetworkResponseSchema,
  GetCustomerGatewayAssociationsResponseSchema,
  GetDevicesResponseSchema,
  GetLinkAssociationsResponseSchema,
  GetLinksResponseSchema,
  GetNetworkResourceCountsResponseSchema,
  GetNetworkResourceRelationshipsResponseSchema,
  GetNetworkResourcesResponseSchema,
  GetNetworkRoutesResponseSchema,
  GetNetworkTelemetryResponseSchema,
  GetResourcePolicyResponseSchema,
  GetRouteAnalysisResponseSchema,
  GetSiteToSiteVpnAttachmentResponseSchema,
  GetSitesResponseSchema,
  GetTransitGatewayConnectPeerAssociationsResponseSchema,
  GetTransitGatewayPeeringResponseSchema,
  GetTransitGatewayRegistrationsResponseSchema,
  GetTransitGatewayRouteTableAttachmentResponseSchema,
  GetVpcAttachmentResponseSchema,
  GlobalNetworkIdSchema,
  IPAddressSchema,
  IntegerSchema,
  LinkIdSchema,
  ListAttachmentsResponseSchema,
  ListConnectPeersResponseSchema,
  ListCoreNetworkPolicyVersionsResponseSchema,
  ListCoreNetworksResponseSchema,
  ListOrganizationServiceAccessStatusResponseSchema,
  ListPeeringsResponseSchema,
  ListTagsForResourceResponseSchema,
  LongSchema,
  PutCoreNetworkPolicyResponseSchema,
  PutResourcePolicyResponseSchema,
  RegisterTransitGatewayResponseSchema,
  RejectAttachmentResponseSchema,
  RestoreCoreNetworkPolicyVersionResponseSchema,
  RouteStateSchema,
  RouteTypeSchema,
  SiteIdSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
  StartRouteAnalysisResponseSchema,
  SubnetArnSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TransitGatewayArnSchema,
  TransitGatewayAttachmentArnSchema,
  TransitGatewayConnectPeerArnSchema,
  TransitGatewayRouteTableArnSchema,
  TunnelProtocolSchema,
  UntagResourceResponseSchema,
  UpdateConnectionResponseSchema,
  UpdateCoreNetworkResponseSchema,
  UpdateDeviceResponseSchema,
  UpdateGlobalNetworkResponseSchema,
  UpdateLinkResponseSchema,
  UpdateNetworkResourceMetadataResponseSchema,
  UpdateSiteResponseSchema,
  UpdateVpcAttachmentResponseSchema,
} from './components'

export const contract = {
  postAttachmentsAttachmentIdAccept: oc
    .route({
      method: 'POST',
      path: '/attachments/{attachmentId}/accept',
      description:
        '<p>Accepts a core network attachment request. </p> <p>Once the attachment request is accepted by a core network owner, the attachment is created and connected to a core network.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(AcceptAttachmentResponseSchema),
  getGlobalNetworksGlobalNetworkIdConnectPeerAssociations: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/connect-peer-associations',
      description: 'Returns information about a core network Connect peer associations.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectPeerIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ConnectPeerIdSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetConnectPeerAssociationsResponseSchema),
  postGlobalNetworksGlobalNetworkIdConnectPeerAssociations: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/connect-peer-associations',
      description:
        '<p>Associates a core network Connect peer with a device and optionally, with a link. </p> <p>If you specify a link, it must be associated with the specified device. You can only associate core network Connect peers that have been created on a core network Connect attachment on a core network. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ConnectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the Connect peer.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateConnectPeerResponseSchema),
  getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/customer-gateway-associations',
      description:
        'Gets the association information for customer gateways that are associated with devices and links in your global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'customerGatewayArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CustomerGatewayArnSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetCustomerGatewayAssociationsResponseSchema),
  postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/customer-gateway-associations',
      description:
        '<p>Associates a customer gateway with a device and optionally, with a link. If you specify a link, it must be associated with the specified device. </p> <p>You can only associate customer gateways that are connected to a VPN attachment on a transit gateway or core network registered in your global network. When you register a transit gateway or core network, customer gateways that are connected to the transit gateway are automatically included in the global network. To list customer gateways that are connected to a transit gateway, use the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeVpnConnections.html">DescribeVpnConnections</a> EC2 API and filter by <code>transit-gateway-id</code>.</p> <p>You cannot associate a customer gateway with more than one device and link. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        CustomerGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the customer gateway.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateCustomerGatewayResponseSchema),
  getGlobalNetworksGlobalNetworkIdLinkAssociations: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/link-associations',
      description:
        'Gets the link associations for a device or a link. Either the device ID or the link ID must be specified.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'deviceId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'linkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetLinkAssociationsResponseSchema),
  postGlobalNetworksGlobalNetworkIdLinkAssociations: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/link-associations',
      description:
        'Associates a link to a device. A device can be associated to multiple links and a link can be associated to multiple devices. The device and link must be in the same global network and the same site.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        LinkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateLinkResponseSchema),
  getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations',
      description:
        'Gets information about one or more of your transit gateway Connect peer associations in a global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'transitGatewayConnectPeerArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransitGatewayConnectPeerArnSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetTransitGatewayConnectPeerAssociationsResponseSchema),
  postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations',
      description:
        "<p>Associates a transit gateway Connect peer with a device, and optionally, with a link. If you specify a link, it must be associated with the specified device. </p> <p>You can only associate transit gateway Connect peers that have been created on a transit gateway that's registered in your global network.</p> <p>You cannot associate a transit gateway Connect peer with more than one device and link. </p>",
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        TransitGatewayConnectPeerArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the Connect peer.'),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the device.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link.'),
      }),
    )
    .output(AssociateTransitGatewayConnectPeerResponseSchema),
  postConnectAttachments: oc
    .route({
      method: 'POST',
      path: '/connect-attachments',
      description:
        '<p>Creates a core network Connect attachment from a specified core network attachment. </p> <p>A core network Connect attachment is a GRE-based tunnel attachment that you can use to establish a connection between a core network and an appliance. A core network Connect attachment uses an existing VPC attachment as the underlying transport mechanism.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of a core network where you want to create the attachment. '),
        EdgeLocation: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The Region where the edge is located.'),
        TransportAttachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the attachment between the two connections.'),
        Options: type({
          'Protocol?': type(TunnelProtocolSchema).and(
            type('unknown').describe('The protocol used for the attachment connection.'),
          ),
        }).describe('Describes a core network Connect attachment options.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The list of key-value tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateConnectAttachmentResponseSchema),
  getConnectPeers: oc
    .route({
      method: 'GET',
      path: '/connect-peers',
      description: 'Returns a list of core network Connect peers.',
      successDescription: 'Success',
    })
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectAttachmentId?': type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListConnectPeersResponseSchema),
  postConnectPeers: oc
    .route({
      method: 'POST',
      path: '/connect-peers',
      description:
        'Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).',
      successDescription: 'Success',
    })
    .input(
      type({
        ConnectAttachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the connection attachment.'),
        'CoreNetworkAddress?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('A Connect peer core network address.'),
        PeerAddress: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The Connect peer address.'),
        'BgpOptions?': type({
          'PeerAsn?': type(LongSchema).and(type('unknown').describe('The Peer ASN of the BGP.')),
        }).describe('Describes the BGP options.'),
        InsideCidrBlocks: type(ConstrainedStringSchema)
          .array()
          .describe('The inside IP addresses used for BGP peering.'),
        'Tags?': type(TagSchema).array().describe('The tags associated with the peer request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateConnectPeerResponseSchema),
  getGlobalNetworksGlobalNetworkIdConnections: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/connections',
      description: 'Gets information about one or more of your connections in a global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectionIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ConnectionIdSchema).array(),
        ),
        'deviceId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetConnectionsResponseSchema),
  postGlobalNetworksGlobalNetworkIdConnections: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/connections',
      description:
        'Creates a connection between two devices. The devices can be a physical or virtual appliance that connects to a third-party appliance in a VPC, or a physical appliance that connects to another physical appliance in an on-premises network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        DeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the first device in the connection.'),
        ConnectedDeviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the second device in the connection.'),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the first device.'),
        'ConnectedLinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the second device.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateConnectionResponseSchema),
  getCoreNetworks: oc
    .route({
      method: 'GET',
      path: '/core-networks',
      description: 'Returns a list of owned and shared core networks.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListCoreNetworksResponseSchema),
  postCoreNetworks: oc
    .route({
      method: 'POST',
      path: '/core-networks',
      description:
        'Creates a core network as part of your global network, and optionally, with a core network policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the global network that a core network will be a part of. '),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of a core network.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('Key-value tags associated with a core network request.'),
        'PolicyDocument?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          )
          .describe('The policy document for creating a core network.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with a core network request.'),
      }),
    )
    .output(CreateCoreNetworkResponseSchema),
  getGlobalNetworksGlobalNetworkIdDevices: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/devices',
      description: 'Gets information about one or more of your devices in a global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'deviceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DeviceIdSchema).array(),
        ),
        'siteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetDevicesResponseSchema),
  postGlobalNetworksGlobalNetworkIdDevices: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/devices',
      description:
        'Creates a new device in a global network. If you specify both a site ID and a location, the location of the site is used for visualization in the Network Manager console.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'AWSLocation?': type({
          'Zone?': type(ConstrainedStringSchema).and(
            type('unknown').describe(
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
            ),
          ),
          'SubnetArn?': type(SubnetArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
            ),
          ),
        }).describe('Specifies a location in Amazon Web Services.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The type of the device.'),
        'Vendor?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Model?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'SerialNumber?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'SiteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateDeviceResponseSchema),
  getGlobalNetworks: oc
    .route({
      method: 'GET',
      path: '/global-networks',
      description:
        'Describes one or more global networks. By default, all global networks are described. To describe the objects in your global network, you must use the appropriate <code>Get*</code> action. For example, to list the transit gateways in your global network, use <a>GetTransitGatewayRegistrations</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'globalNetworkIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GlobalNetworkIdSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(DescribeGlobalNetworksResponseSchema),
  postGlobalNetworks: oc
    .route({
      method: 'POST',
      path: '/global-networks',
      description: 'Creates a new, empty global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateGlobalNetworkResponseSchema),
  getGlobalNetworksGlobalNetworkIdLinks: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/links',
      description:
        '<p>Gets information about one or more links in a specified global network.</p> <p>If you specify the site ID, you cannot specify the type or provider in the same request. You can specify the type and provider in the same request.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'linkIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LinkIdSchema).array(),
        ),
        'siteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetLinksResponseSchema),
  postGlobalNetworksGlobalNetworkIdLinks: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/links',
      description: 'Creates a new link for a specified site.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        Bandwidth: type({
          'UploadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Upload speed in Mbps.'),
          ),
          'DownloadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Download speed in Mbps.'),
          ),
        }).describe('Describes bandwidth information.'),
        'Provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          ),
        SiteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateLinkResponseSchema),
  getGlobalNetworksGlobalNetworkIdSites: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/sites',
      description: 'Gets information about one or more of your sites in a global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'siteIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SiteIdSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetSitesResponseSchema),
  postGlobalNetworksGlobalNetworkIdSites: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/sites',
      description: 'Creates a new site in a global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The tags to apply to the resource during creation.'),
      }),
    )
    .output(CreateSiteResponseSchema),
  postSiteToSiteVpnAttachments: oc
    .route({
      method: 'POST',
      path: '/site-to-site-vpn-attachments',
      description:
        'Creates an Amazon Web Services site-to-site VPN attachment on an edge location of a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "The ID of a core network where you're creating a site-to-site VPN attachment.",
          ),
        VpnConnectionArn: type('string')
          .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The ARN identifying the VPN attachment.'),
        'Tags?': type(TagSchema).array().describe('The tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateSiteToSiteVpnAttachmentResponseSchema),
  postTransitGatewayPeerings: oc
    .route({
      method: 'POST',
      path: '/transit-gateway-peerings',
      description: 'Creates a transit gateway peering connection.',
      successDescription: 'Success',
    })
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of a core network.'),
        TransitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The ARN of the transit gateway for the peering request.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The list of key-value tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateTransitGatewayPeeringResponseSchema),
  postTransitGatewayRouteTableAttachments: oc
    .route({
      method: 'POST',
      path: '/transit-gateway-route-table-attachments',
      description: 'Creates a transit gateway route table attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        PeeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the peer for the '),
        TransitGatewayRouteTableArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          ),
        'Tags?': type(TagSchema)
          .array()
          .describe('The list of key-value tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateTransitGatewayRouteTableAttachmentResponseSchema),
  postVpcAttachments: oc
    .route({
      method: 'POST',
      path: '/vpc-attachments',
      description: 'Creates a VPC attachment on an edge location of a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of a core network for the VPC attachment.'),
        VpcArn: type('string')
          .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The ARN of the VPC.'),
        SubnetArns: type(SubnetArnSchema).array().describe('The subnet ARN of the VPC attachment.'),
        'Options?': type({
          'Ipv6Support?': type(BooleanSchema).and(
            type('unknown').describe('Indicates whether IPv6 is supported.'),
          ),
          'ApplianceModeSupport?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
            ),
          ),
        }).describe('Describes the VPC options.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The key-value tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateVpcAttachmentResponseSchema),
  deleteAttachmentsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/attachments/{attachmentId}',
      description: 'Deletes an attachment. Supports all attachment types.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteAttachmentResponseSchema),
  getConnectPeersConnectPeerId: oc
    .route({
      method: 'GET',
      path: '/connect-peers/{connectPeerId}',
      description: 'Returns information about a core network Connect peer.',
      successDescription: 'Success',
    })
    .input(
      type({
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetConnectPeerResponseSchema),
  deleteConnectPeersConnectPeerId: oc
    .route({
      method: 'DELETE',
      path: '/connect-peers/{connectPeerId}',
      description: 'Deletes a Connect peer.',
      successDescription: 'Success',
    })
    .input(
      type({
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteConnectPeerResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/connections/{connectionId}',
      description: 'Deletes the specified connection in your global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectionId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteConnectionResponseSchema),
  patchGlobalNetworksGlobalNetworkIdConnectionsConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}/connections/{connectionId}',
      description:
        'Updates the information for an existing connection. To remove information for any of the parameters, specify an empty string.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectionId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'LinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the first device in the connection.'),
        'ConnectedLinkId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the link for the second device in the connection.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          ),
      }),
    )
    .output(UpdateConnectionResponseSchema),
  getCoreNetworksCoreNetworkId: oc
    .route({
      method: 'GET',
      path: '/core-networks/{coreNetworkId}',
      description: 'Returns information about the LIVE policy for a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetCoreNetworkResponseSchema),
  deleteCoreNetworksCoreNetworkId: oc
    .route({
      method: 'DELETE',
      path: '/core-networks/{coreNetworkId}',
      description:
        'Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteCoreNetworkResponseSchema),
  patchCoreNetworksCoreNetworkId: oc
    .route({
      method: 'PATCH',
      path: '/core-networks/{coreNetworkId}',
      description: 'Updates the description of a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description of the update.'),
      }),
    )
    .output(UpdateCoreNetworkResponseSchema),
  deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId: oc
    .route({
      method: 'DELETE',
      path: '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}',
      description:
        "Deletes a policy version from a core network. You can't delete the current LIVE policy.",
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        policyVersionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeleteCoreNetworkPolicyVersionResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdDevicesDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/devices/{deviceId}',
      description:
        'Deletes an existing device. You must first disassociate the device from any links and customer gateways.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteDeviceResponseSchema),
  patchGlobalNetworksGlobalNetworkIdDevicesDeviceId: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}/devices/{deviceId}',
      description:
        'Updates the details for an existing device. To remove information for any of the parameters, specify an empty string.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'AWSLocation?': type({
          'Zone?': type(ConstrainedStringSchema).and(
            type('unknown').describe(
              'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
            ),
          ),
          'SubnetArn?': type(SubnetArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
            ),
          ),
        }).describe('Specifies a location in Amazon Web Services.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The type of the device.'),
        'Vendor?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Model?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'SerialNumber?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
        'SiteId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the site.'),
      }),
    )
    .output(UpdateDeviceResponseSchema),
  deleteGlobalNetworksGlobalNetworkId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}',
      description:
        'Deletes an existing global network. You must first delete all global network objects (devices, links, and sites), deregister all transit gateways, and delete any core networks.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteGlobalNetworkResponseSchema),
  patchGlobalNetworksGlobalNetworkId: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}',
      description:
        'Updates an existing global network. To remove information for any of the parameters, specify an empty string.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
      }),
    )
    .output(UpdateGlobalNetworkResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/links/{linkId}',
      description:
        'Deletes an existing link. You must first disassociate the link from any devices and customer gateways.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteLinkResponseSchema),
  patchGlobalNetworksGlobalNetworkIdLinksLinkId: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}/links/{linkId}',
      description:
        'Updates the details for an existing link. To remove information for any of the parameters, specify an empty string.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Type?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
        'Bandwidth?': type({
          'UploadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Upload speed in Mbps.'),
          ),
          'DownloadSpeed?': type(IntegerSchema).and(
            type('unknown').describe('Download speed in Mbps.'),
          ),
        }).describe('Describes bandwidth information.'),
        'Provider?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          ),
      }),
    )
    .output(UpdateLinkResponseSchema),
  deletePeeringsPeeringId: oc
    .route({
      method: 'DELETE',
      path: '/peerings/{peeringId}',
      description: 'Deletes an existing peering connection.',
      successDescription: 'Success',
    })
    .input(
      type({
        peeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeletePeeringResponseSchema),
  getResourcePolicyResourceArn: oc
    .route({
      method: 'GET',
      path: '/resource-policy/{resourceArn}',
      description: 'Returns information about a resource policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      }),
    )
    .output(GetResourcePolicyResponseSchema),
  postResourcePolicyResourceArn: oc
    .route({
      method: 'POST',
      path: '/resource-policy/{resourceArn}',
      description: 'Creates or updates a resource policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        PolicyDocument: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          )
          .describe('The JSON resource policy document.'),
      }),
    )
    .output(PutResourcePolicyResponseSchema),
  deleteResourcePolicyResourceArn: oc
    .route({
      method: 'DELETE',
      path: '/resource-policy/{resourceArn}',
      description:
        'Deletes a resource policy for the specified resource. This revokes the access of the principals specified in the resource policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdSitesSiteId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/sites/{siteId}',
      description:
        'Deletes an existing site. The site cannot be associated with any device or link.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        siteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteSiteResponseSchema),
  patchGlobalNetworksGlobalNetworkIdSitesSiteId: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}/sites/{siteId}',
      description:
        'Updates the information for an existing site. To remove information for any of the parameters, specify an empty string.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        siteId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          ),
        'Location?': type({
          'Address?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The physical address.'),
          ),
          'Latitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The latitude.')),
          'Longitude?': type(ConstrainedStringSchema).and(
            type('unknown').describe('The longitude.'),
          ),
        }).describe('Describes a location.'),
      }),
    )
    .output(UpdateSiteResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/transit-gateway-registrations/{transitGatewayArn}',
      description:
        'Deregisters a transit gateway from your global network. This action does not delete your transit gateway, or modify any of its attachments. This action removes any customer gateway associations.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        transitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DeregisterTransitGatewayResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/connect-peer-associations/{connectPeerId}',
      description: 'Disassociates a core network Connect peer from a device and a link. ',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DisassociateConnectPeerResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/customer-gateway-associations/{customerGatewayArn}',
      description: 'Disassociates a customer gateway from a device and a link.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        customerGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      }),
    )
    .output(DisassociateCustomerGatewayResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId: oc
    .route({
      method: 'DELETE',
      path: '/global-networks/{globalNetworkId}/link-associations#deviceId&linkId',
      description:
        'Disassociates an existing device from a link. You must first disassociate any customer gateways that are associated with the link.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        deviceId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        linkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DisassociateLinkResponseSchema),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn:
    oc
      .route({
        method: 'DELETE',
        path: '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations/{transitGatewayConnectPeerArn}',
        description: 'Disassociates a transit gateway Connect peer from a device and link.',
        successDescription: 'Success',
      })
      .input(
        type({
          globalNetworkId: type('string')
            .and(/[\s\S]*/)
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
          transitGatewayConnectPeerArn: type('string')
            .and(/[\s\S]*/)
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        }),
      )
      .output(DisassociateTransitGatewayConnectPeerResponseSchema),
  postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute: oc
    .route({
      method: 'POST',
      path: '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}/execute',
      description:
        'Executes a change set on your core network. Deploys changes globally based on the policy submitted..',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        policyVersionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExecuteCoreNetworkChangeSetResponseSchema),
  getConnectAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/connect-attachments/{attachmentId}',
      description: 'Returns information about a core network Connect attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetConnectAttachmentResponseSchema),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId: oc
    .route({
      method: 'GET',
      path: '/core-networks/{coreNetworkId}/core-network-change-events/{policyVersionId}',
      description: 'Returns information about a core network change event.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        policyVersionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetCoreNetworkChangeEventsResponseSchema),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId: oc
    .route({
      method: 'GET',
      path: '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}',
      description:
        'Returns a change set between the LIVE core network policy and a submitted policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        policyVersionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetCoreNetworkChangeSetResponseSchema),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicy: oc
    .route({
      method: 'GET',
      path: '/core-networks/{coreNetworkId}/core-network-policy',
      description:
        'Returns details about a core network policy. You can get details about your current live policy or any previous policy version.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'policyVersionId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'alias?': type("'LIVE' | 'LATEST'"),
      }),
    )
    .output(GetCoreNetworkPolicyResponseSchema),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicy: oc
    .route({
      method: 'POST',
      path: '/core-networks/{coreNetworkId}/core-network-policy',
      description:
        'Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        PolicyDocument: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
          )
          .describe('The policy document.'),
        'Description?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('a core network policy description.'),
        'LatestVersionId?': type('number.integer').describe('The ID of a core network policy. '),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(PutCoreNetworkPolicyResponseSchema),
  getGlobalNetworksGlobalNetworkIdNetworkResourceCount: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/network-resource-count',
      description:
        'Gets the count of network resources, by resource type, for the specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetNetworkResourceCountsResponseSchema),
  getGlobalNetworksGlobalNetworkIdNetworkResourceRelationships: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/network-resource-relationships',
      description: 'Gets the network resource relationships for the specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetNetworkResourceRelationshipsResponseSchema),
  getGlobalNetworksGlobalNetworkIdNetworkResources: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/network-resources',
      description:
        '<p>Describes the network resources for the specified global network.</p> <p>The results include information from the corresponding Describe call for the resource, minus any sensitive information such as pre-shared keys.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetNetworkResourcesResponseSchema),
  postGlobalNetworksGlobalNetworkIdNetworkRoutes: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/network-routes',
      description: 'Gets the network routes of the specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        RouteTableIdentifier: type({
          'TransitGatewayRouteTableArn?': type(TransitGatewayRouteTableArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway route table.'),
          ),
          'CoreNetworkSegmentEdge?': type(CoreNetworkSegmentEdgeIdentifierSchema).and(
            type('unknown').describe('The segment edge in a core network.'),
          ),
        }).describe('Describes a route table.'),
        'ExactCidrMatches?': type(ConstrainedStringSchema).array().describe('An exact CIDR block.'),
        'LongestPrefixMatches?': type(ConstrainedStringSchema)
          .array()
          .describe('The most specific route that matches the traffic (longest prefix match).'),
        'SubnetOfMatches?': type(ConstrainedStringSchema)
          .array()
          .describe('The routes with a subnet that match the specified CIDR filter.'),
        'SupernetOfMatches?': type(ConstrainedStringSchema)
          .array()
          .describe(
            'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          ),
        'PrefixListIds?': type(ConstrainedStringSchema)
          .array()
          .describe('The IDs of the prefix lists.'),
        'States?': type(RouteStateSchema).array().describe('The route states.'),
        'Types?': type(RouteTypeSchema).array().describe('The route types.'),
        'DestinationFilters?': type({ '[string]': FilterValuesSchema }).describe(
          'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
        ),
      }),
    )
    .output(GetNetworkRoutesResponseSchema),
  getGlobalNetworksGlobalNetworkIdNetworkTelemetry: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/network-telemetry',
      description: 'Gets the network telemetry of the specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'registeredGatewayArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'awsRegion?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'accountId?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        'resourceType?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceArn?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetNetworkTelemetryResponseSchema),
  getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/route-analyses/{routeAnalysisId}',
      description: 'Gets information about the specified route analysis.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        routeAnalysisId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GetRouteAnalysisResponseSchema),
  getSiteToSiteVpnAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/site-to-site-vpn-attachments/{attachmentId}',
      description: 'Returns information about a site-to-site VPN attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetSiteToSiteVpnAttachmentResponseSchema),
  getTransitGatewayPeeringsPeeringId: oc
    .route({
      method: 'GET',
      path: '/transit-gateway-peerings/{peeringId}',
      description: 'Returns information about a transit gateway peer.',
      successDescription: 'Success',
    })
    .input(
      type({
        peeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetTransitGatewayPeeringResponseSchema),
  getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: oc
    .route({
      method: 'GET',
      path: '/global-networks/{globalNetworkId}/transit-gateway-registrations',
      description:
        'Gets information about the transit gateway registrations in a specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'transitGatewayArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TransitGatewayArnSchema).array(),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(GetTransitGatewayRegistrationsResponseSchema),
  postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/transit-gateway-registrations',
      description:
        'Registers a transit gateway in your global network. Not all Regions support transit gateways for global networks. For a list of the supported Regions, see <a href="https://docs.aws.amazon.com/network-manager/latest/tgwnm/what-are-global-networks.html#nm-available-regions">Region Availability</a> in the <i>Amazon Web Services Transit Gateways for Global Networks User Guide</i>. The transit gateway can be in any of the supported Amazon Web Services Regions, but it must be owned by the same Amazon Web Services account that owns the global network. You cannot register a transit gateway in more than one global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        TransitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The Amazon Resource Name (ARN) of the transit gateway.'),
      }),
    )
    .output(RegisterTransitGatewayResponseSchema),
  getTransitGatewayRouteTableAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/transit-gateway-route-table-attachments/{attachmentId}',
      description: 'Returns information about a transit gateway route table attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetTransitGatewayRouteTableAttachmentResponseSchema),
  getVpcAttachmentsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/vpc-attachments/{attachmentId}',
      description: 'Returns information about a VPC attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetVpcAttachmentResponseSchema),
  patchVpcAttachmentsAttachmentId: oc
    .route({
      method: 'PATCH',
      path: '/vpc-attachments/{attachmentId}',
      description: 'Updates a VPC attachment.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'AddSubnetArns?': type(SubnetArnSchema)
          .array()
          .describe('Adds a subnet ARN to the VPC attachment.'),
        'RemoveSubnetArns?': type(SubnetArnSchema)
          .array()
          .describe('Removes a subnet ARN from the attachment.'),
        'Options?': type({
          'Ipv6Support?': type(BooleanSchema).and(
            type('unknown').describe('Indicates whether IPv6 is supported.'),
          ),
          'ApplianceModeSupport?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
            ),
          ),
        }).describe('Describes the VPC options.'),
      }),
    )
    .output(UpdateVpcAttachmentResponseSchema),
  getAttachments: oc
    .route({
      method: 'GET',
      path: '/attachments',
      description: 'Returns a list of core network attachments.',
      successDescription: 'Success',
    })
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'attachmentType?': type(
          "'CONNECT' | 'SITE_TO_SITE_VPN' | 'VPC' | 'TRANSIT_GATEWAY_ROUTE_TABLE'",
        ),
        'edgeLocation?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'state?': type(
          "'REJECTED' | 'PENDING_ATTACHMENT_ACCEPTANCE' | 'CREATING' | 'FAILED' | 'AVAILABLE' | 'UPDATING' | 'PENDING_NETWORK_UPDATE' | 'PENDING_TAG_ACCEPTANCE' | 'DELETING'",
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListAttachmentsResponseSchema),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions: oc
    .route({
      method: 'GET',
      path: '/core-networks/{coreNetworkId}/core-network-policy-versions',
      description: 'Returns a list of core network policy versions.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListCoreNetworkPolicyVersionsResponseSchema),
  getOrganizationsServiceAccess: oc
    .route({
      method: 'GET',
      path: '/organizations/service-access',
      description:
        'Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      }),
    )
    .output(ListOrganizationServiceAccessStatusResponseSchema),
  postOrganizationsServiceAccess: oc
    .route({
      method: 'POST',
      path: '/organizations/service-access',
      description:
        'Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. ',
      successDescription: 'Success',
    })
    .input(
      type({
        Action: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          ),
      }),
    )
    .output(StartOrganizationServiceAccessUpdateResponseSchema),
  getPeerings: oc
    .route({
      method: 'GET',
      path: '/peerings',
      description: 'Lists the peerings for a core network.',
      successDescription: 'Success',
    })
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'peeringType?': type("'TRANSIT_GATEWAY'"),
        'edgeLocation?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'state?': type("'CREATING' | 'FAILED' | 'AVAILABLE' | 'DELETING'"),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListPeeringsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags for a specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Tags a specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        Tags: type(TagSchema).array().describe('The tags to apply to the specified resource.'),
      }),
    )
    .output(TagResourceResponseSchema),
  postAttachmentsAttachmentIdReject: oc
    .route({
      method: 'POST',
      path: '/attachments/{attachmentId}/reject',
      description: 'Rejects a core network attachment request.',
      successDescription: 'Success',
    })
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RejectAttachmentResponseSchema),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore: oc
    .route({
      method: 'POST',
      path: '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}/restore',
      description:
        'Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy.',
      successDescription: 'Success',
    })
    .input(
      type({
        coreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        policyVersionId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RestoreCoreNetworkPolicyVersionResponseSchema),
  postGlobalNetworksGlobalNetworkIdRouteAnalyses: oc
    .route({
      method: 'POST',
      path: '/global-networks/{globalNetworkId}/route-analyses',
      description:
        'Starts analyzing the routing path between the specified source and destination. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/route-analyzer.html">Route Analyzer</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        Source: type({
          'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway attachment.'),
          ),
          'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
        }).describe('Describes a source or a destination.'),
        Destination: type({
          'TransitGatewayAttachmentArn?': type(TransitGatewayAttachmentArnSchema).and(
            type('unknown').describe('The ARN of the transit gateway attachment.'),
          ),
          'IpAddress?': type(IPAddressSchema).and(type('unknown').describe('The IP address.')),
        }).describe('Describes a source or a destination.'),
        'IncludeReturnPath?': type('boolean').describe(
          'Indicates whether to analyze the return path. The default is <code>false</code>.',
        ),
        'UseMiddleboxes?': type('boolean').describe(
          'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
        ),
      }),
    )
    .output(StartRouteAnalysisResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes tags from a specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagKeySchema).array(),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata: oc
    .route({
      method: 'PATCH',
      path: '/global-networks/{globalNetworkId}/network-resources/{resourceArn}/metadata',
      description: 'Updates the resource metadata for the specified global network.',
      successDescription: 'Success',
    })
    .input(
      type({
        globalNetworkId: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        resourceArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
        Metadata: type({ '[string]': ConstrainedStringSchema }).describe('The resource metadata.'),
      }),
    )
    .output(UpdateNetworkResourceMetadataResponseSchema),
}
