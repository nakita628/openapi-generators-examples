import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssociateConnectPeerResponseSchema,
  AssociateCustomerGatewayResponseSchema,
  AssociateLinkResponseSchema,
  AssociateTransitGatewayConnectPeerResponseSchema,
  ConnectPeerIdSchema,
  ConnectionIdSchema,
  ConstrainedStringSchema,
  CoreNetworkSegmentEdgeIdentifierSchema,
  CreateConnectionResponseSchema,
  CreateDeviceResponseSchema,
  CreateGlobalNetworkResponseSchema,
  CreateLinkResponseSchema,
  CreateSiteResponseSchema,
  CustomerGatewayArnSchema,
  DeleteConnectionResponseSchema,
  DeleteDeviceResponseSchema,
  DeleteGlobalNetworkResponseSchema,
  DeleteLinkResponseSchema,
  DeleteSiteResponseSchema,
  DeregisterTransitGatewayResponseSchema,
  DescribeGlobalNetworksResponseSchema,
  DeviceIdSchema,
  DisassociateConnectPeerResponseSchema,
  DisassociateCustomerGatewayResponseSchema,
  DisassociateLinkResponseSchema,
  DisassociateTransitGatewayConnectPeerResponseSchema,
  FilterValuesSchema,
  GetConnectPeerAssociationsResponseSchema,
  GetConnectionsResponseSchema,
  GetCustomerGatewayAssociationsResponseSchema,
  GetDevicesResponseSchema,
  GetLinkAssociationsResponseSchema,
  GetLinksResponseSchema,
  GetNetworkResourceCountsResponseSchema,
  GetNetworkResourceRelationshipsResponseSchema,
  GetNetworkResourcesResponseSchema,
  GetNetworkRoutesResponseSchema,
  GetNetworkTelemetryResponseSchema,
  GetRouteAnalysisResponseSchema,
  GetSitesResponseSchema,
  GetTransitGatewayConnectPeerAssociationsResponseSchema,
  GetTransitGatewayRegistrationsResponseSchema,
  GlobalNetworkIdSchema,
  IPAddressSchema,
  IntegerSchema,
  LinkIdSchema,
  RegisterTransitGatewayResponseSchema,
  RouteStateSchema,
  RouteTypeSchema,
  SiteIdSchema,
  StartRouteAnalysisResponseSchema,
  SubnetArnSchema,
  TagSchema,
  TransitGatewayArnSchema,
  TransitGatewayAttachmentArnSchema,
  TransitGatewayConnectPeerArnSchema,
  TransitGatewayRouteTableArnSchema,
  UpdateConnectionResponseSchema,
  UpdateDeviceResponseSchema,
  UpdateGlobalNetworkResponseSchema,
  UpdateLinkResponseSchema,
  UpdateNetworkResourceMetadataResponseSchema,
  UpdateSiteResponseSchema,
} from '../components'

export const getGlobalNetworksGlobalNetworkIdConnectPeerAssociations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetConnectPeerAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdConnectPeerAssociations = os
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
  .output(AssociateConnectPeerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetCustomerGatewayAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations = os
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
  .output(AssociateCustomerGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdLinkAssociations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetLinkAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdLinkAssociations = os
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
  .output(AssociateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetTransitGatewayConnectPeerAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations = os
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
  .output(AssociateTransitGatewayConnectPeerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdConnections = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdConnections = os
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
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdDevices = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdDevices = os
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
            .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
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
  .output(CreateDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworks = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(DescribeGlobalNetworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworks = os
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
  .output(CreateGlobalNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdLinks = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdLinks = os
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
  .output(CreateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdSites = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetSitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdSites = os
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
            .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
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
  .output(CreateSiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId = os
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
  .output(DeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkIdConnectionsConnectionId = os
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
  .output(UpdateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdDevicesDeviceId = os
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
  .output(DeleteDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkIdDevicesDeviceId = os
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
            .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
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
  .output(UpdateDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkId = os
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
  .output(DeleteGlobalNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkId = os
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
  .output(UpdateGlobalNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdLinksLinkId = os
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
  .output(DeleteLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkIdLinksLinkId = os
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
  .output(UpdateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdSitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/global-networks/{globalNetworkId}/sites/{siteId}',
    description: 'Deletes an existing site. The site cannot be associated with any device or link.',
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
  .output(DeleteSiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkIdSitesSiteId = os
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
            .intersection(ConstrainedStringSchema, z.any().meta({ description: 'The longitude.' }))
            .exactOptional(),
        })
        .meta({ description: 'Describes a location.' })
        .exactOptional(),
    }),
  )
  .output(UpdateSiteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn = os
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
  .output(DeregisterTransitGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId = os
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
  .output(DisassociateConnectPeerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn = os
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
  .output(DisassociateCustomerGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId = os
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
  .output(DisassociateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn =
  os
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
    .output(DisassociateTransitGatewayConnectPeerResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdNetworkResourceCount = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetNetworkResourceCountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdNetworkResourceRelationships = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetNetworkResourceRelationshipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdNetworkResources = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetNetworkResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdNetworkRoutes = os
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
      States: z.array(RouteStateSchema).meta({ description: 'The route states.' }).exactOptional(),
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
  .output(GetNetworkRoutesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdNetworkTelemetry = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetNetworkTelemetryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId = os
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
  .output(GetRouteAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(GetTransitGatewayRegistrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations = os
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
  .output(RegisterTransitGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGlobalNetworksGlobalNetworkIdRouteAnalyses = os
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
  .output(StartRouteAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata = os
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
  .output(UpdateNetworkResourceMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
