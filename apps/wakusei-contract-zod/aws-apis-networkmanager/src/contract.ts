import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectPeerIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConnectPeerIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        ConnectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the Connect peer.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        customerGatewayArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CustomerGatewayArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        CustomerGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the customer gateway.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' }),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayConnectPeerArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransitGatewayConnectPeerArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        TransitGatewayConnectPeerArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the Connect peer.' }),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the device.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link.' })
          .exactOptional(),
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
      z.object({
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({
            description: 'The ID of a core network where you want to create the attachment. ',
          }),
        EdgeLocation: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The Region where the edge is located.' }),
        TransportAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the attachment between the two connections.' }),
        Options: z
          .object({
            Protocol: z
              .intersection(
                TunnelProtocolSchema,
                z.any().meta({ description: 'The protocol used for the attachment connection.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a core network Connect attachment options.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The list of key-value tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        connectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        ConnectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the connection attachment.' }),
        CoreNetworkAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'A Connect peer core network address.' })
          .exactOptional(),
        PeerAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'The Connect peer address.' }),
        BgpOptions: z
          .object({
            PeerAsn: z
              .intersection(LongSchema, z.any().meta({ description: 'The Peer ASN of the BGP.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the BGP options.' })
          .exactOptional(),
        InsideCidrBlocks: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The inside IP addresses used for BGP peering.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags associated with the peer request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConnectionIdSchema),
          )
          .exactOptional(),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        DeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the first device in the connection.' }),
        ConnectedDeviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the second device in the connection.' }),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the first device.' })
          .exactOptional(),
        ConnectedLinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the second device.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        GlobalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({
            description: 'The ID of the global network that a core network will be a part of. ',
          }),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The description of a core network.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'Key-value tags associated with a core network request.' })
          .exactOptional(),
        PolicyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10000000)
          .meta({ description: 'The policy document for creating a core network.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with a core network request.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DeviceIdSchema),
          )
          .exactOptional(),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        AWSLocation: z
          .object({
            Zone: z
              .intersection(
                ConstrainedStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
              )
              .exactOptional(),
            SubnetArn: z
              .intersection(
                SubnetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies a location in Amazon Web Services.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The type of the device.' })
          .exactOptional(),
        Vendor: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Model: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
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
      z.object({
        globalNetworkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GlobalNetworkIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LinkIdSchema),
          )
          .exactOptional(),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          })
          .exactOptional(),
        Bandwidth: z
          .object({
            UploadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
              .exactOptional(),
            DownloadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes bandwidth information.' }),
        Provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
          })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SiteIdSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the resource during creation.' })
          .exactOptional(),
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
      z.object({
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({
            description:
              "The ID of a core network where you're creating a site-to-site VPN attachment.",
          }),
        VpnConnectionArn: z
          .string()
          .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
          .min(0)
          .max(500)
          .meta({ description: 'The ARN identifying the VPN attachment.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of a core network.' }),
        TransitGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The ARN of the transit gateway for the peering request.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The list of key-value tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        PeeringId: z
          .string()
          .regex(/^peering-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the peer for the ' }),
        TransitGatewayRouteTableArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({
            description:
              'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The list of key-value tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        CoreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of a core network for the VPC attachment.' }),
        VpcArn: z
          .string()
          .regex(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\/vpc-[0-9a-f]{8,17}$/)
          .min(0)
          .max(500)
          .meta({ description: 'The ARN of the VPC.' }),
        SubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'The subnet ARN of the VPC attachment.' }),
        Options: z
          .object({
            Ipv6Support: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the VPC options.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The key-value tags associated with the request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        LinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the first device in the connection.' })
          .exactOptional(),
        ConnectedLinkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the link for the second device in the connection.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The description of the update.' })
          .exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        AWSLocation: z
          .object({
            Zone: z
              .intersection(
                ConstrainedStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Zone that the device is located in. Specify the ID of an Availability Zone, Local Zone, Wavelength Zone, or an Outpost.',
                  }),
              )
              .exactOptional(),
            SubnetArn: z
              .intersection(
                SubnetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the subnet that the device is located in.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies a location in Amazon Web Services.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The type of the device.' })
          .exactOptional(),
        Vendor: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Model: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the site.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
        Bandwidth: z
          .object({
            UploadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Upload speed in Mbps.' }))
              .exactOptional(),
            DownloadSpeed: z
              .intersection(IntegerSchema, z.any().meta({ description: 'Download speed in Mbps.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes bandwidth information.' })
          .exactOptional(),
        Provider: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
          })
          .exactOptional(),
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
      z.object({
        peeringId: z
          .string()
          .regex(/^peering-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
        PolicyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10000000)
          .meta({ description: 'The JSON resource policy document.' }),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({
            description:
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
          })
          .exactOptional(),
        Location: z
          .object({
            Address: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The physical address.' }),
              )
              .exactOptional(),
            Latitude: z
              .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The latitude.' }))
              .exactOptional(),
            Longitude: z
              .intersection(
                ConstrainedStringSchema,
                z.any().meta({ description: 'The longitude.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a location.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        customerGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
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
        z.object({
          globalNetworkId: z
            .string()
            .regex(/[\s\S]*/)
            .min(0)
            .max(50),
          transitGatewayConnectPeerArn: z
            .string()
            .regex(/[\s\S]*/)
            .min(0)
            .max(500),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        alias: z.enum(['LIVE', 'LATEST']).exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        PolicyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10000000)
          .meta({ description: 'The policy document.' }),
        Description: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'a core network policy description.' })
          .exactOptional(),
        LatestVersionId: z
          .int()
          .meta({ description: 'The ID of a core network policy. ' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        RouteTableIdentifier: z
          .object({
            TransitGatewayRouteTableArn: z
              .intersection(
                TransitGatewayRouteTableArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway route table.' }),
              )
              .exactOptional(),
            CoreNetworkSegmentEdge: z
              .intersection(
                CoreNetworkSegmentEdgeIdentifierSchema,
                z.any().meta({ description: 'The segment edge in a core network.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a route table.' }),
        ExactCidrMatches: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'An exact CIDR block.' })
          .exactOptional(),
        LongestPrefixMatches: z
          .array(ConstrainedStringSchema)
          .meta({
            description: 'The most specific route that matches the traffic (longest prefix match).',
          })
          .exactOptional(),
        SubnetOfMatches: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The routes with a subnet that match the specified CIDR filter.' })
          .exactOptional(),
        SupernetOfMatches: z
          .array(ConstrainedStringSchema)
          .meta({
            description:
              'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
          })
          .exactOptional(),
        PrefixListIds: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The IDs of the prefix lists.' })
          .exactOptional(),
        States: z
          .array(RouteStateSchema)
          .meta({ description: 'The route states.' })
          .exactOptional(),
        Types: z.array(RouteTypeSchema).meta({ description: 'The route types.' }).exactOptional(),
        DestinationFilters: z
          .record(z.string(), FilterValuesSchema)
          .meta({
            description:
              'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
          })
          .exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        registeredGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        awsRegion: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        accountId: z
          .string()
          .regex(/[\s\S]*/)
          .length(12)
          .exactOptional(),
        resourceType: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .exactOptional(),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        routeAnalysisId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        peeringId: z
          .string()
          .regex(/^peering-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TransitGatewayArnSchema),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        TransitGatewayArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The Amazon Resource Name (ARN) of the transit gateway.' }),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        AddSubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'Adds a subnet ARN to the VPC attachment.' })
          .exactOptional(),
        RemoveSubnetArns: z
          .array(SubnetArnSchema)
          .meta({ description: 'Removes a subnet ARN from the attachment.' })
          .exactOptional(),
        Options: z
          .object({
            Ipv6Support: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Indicates whether IPv6 is supported.' }),
              )
              .exactOptional(),
            ApplianceModeSupport: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether appliance mode is supported. If enabled, traffic flow between a source and destination use the same Availability Zone for the VPC attachment for the lifetime of that flow. The default value is <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the VPC options.' })
          .exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        attachmentType: z
          .enum(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE'])
          .exactOptional(),
        edgeLocation: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        state: z
          .enum([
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
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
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
      z.object({
        Action: z
          .string()
          .min(0)
          .max(50)
          .meta({
            description:
              'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          }),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        peeringType: z.literal('TRANSIT_GATEWAY').exactOptional(),
        edgeLocation: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(63)
          .exactOptional(),
        state: z.enum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags to apply to the specified resource.' }),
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
      z.object({
        attachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        Source: z
          .object({
            TransitGatewayAttachmentArn: z
              .intersection(
                TransitGatewayAttachmentArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
              )
              .exactOptional(),
            IpAddress: z
              .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a source or a destination.' }),
        Destination: z
          .object({
            TransitGatewayAttachmentArn: z
              .intersection(
                TransitGatewayAttachmentArnSchema,
                z.any().meta({ description: 'The ARN of the transit gateway attachment.' }),
              )
              .exactOptional(),
            IpAddress: z
              .intersection(IPAddressSchema, z.any().meta({ description: 'The IP address.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes a source or a destination.' }),
        IncludeReturnPath: z
          .boolean()
          .meta({
            description:
              'Indicates whether to analyze the return path. The default is <code>false</code>.',
          })
          .exactOptional(),
        UseMiddleboxes: z
          .boolean()
          .meta({
            description:
              'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
          })
          .exactOptional(),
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
      z.object({
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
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
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        resourceArn: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(1500),
        Metadata: z
          .record(z.string(), ConstrainedStringSchema)
          .meta({ description: 'The resource metadata.' }),
      }),
    )
    .output(UpdateNetworkResourceMetadataResponseSchema),
}
