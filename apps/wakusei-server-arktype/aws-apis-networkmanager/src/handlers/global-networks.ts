import { os } from '@orpc/server'
import { type } from 'arktype'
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
        'Longitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The longitude.')),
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
        'UploadSpeed?': type(IntegerSchema).and(type('unknown').describe('Upload speed in Mbps.')),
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
        'Longitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The longitude.')),
      }).describe('Describes a location.'),
      'Tags?': type(TagSchema)
        .array()
        .describe('The tags to apply to the resource during creation.'),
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
        'Longitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The longitude.')),
      }).describe('Describes a location.'),
      'SiteId?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of the site.'),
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
    type({
      globalNetworkId: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'UploadSpeed?': type(IntegerSchema).and(type('unknown').describe('Upload speed in Mbps.')),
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
        'Longitude?': type(ConstrainedStringSchema).and(type('unknown').describe('The longitude.')),
      }).describe('Describes a location.'),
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
  .output(UpdateNetworkResourceMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
