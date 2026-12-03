import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const globalNetworksRouter = t.router({
  getGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectPeerIds: v.optional(v.array(ConnectPeerIdSchema)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetConnectPeerAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        ConnectPeerId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description('The ID of the Connect peer.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    )
    .output(AssociateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        customerGatewayArns: v.optional(v.array(CustomerGatewayArnSchema)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetCustomerGatewayAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        CustomerGatewayArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the customer gateway.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    )
    .output(AssociateCustomerGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        ),
        linkId: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetLinkAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the link.'),
        ),
      }),
    )
    .output(AssociateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        transitGatewayConnectPeerArns: v.optional(v.array(TransitGatewayConnectPeerArnSchema)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetTransitGatewayConnectPeerAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        TransitGatewayConnectPeerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the Connect peer.'),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the device.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link.'),
          ),
        ),
      }),
    )
    .output(AssociateTransitGatewayConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdConnections: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectionIds: v.optional(v.array(ConnectionIdSchema)),
        deviceId: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnections: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        DeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the first device in the connection.'),
        ),
        ConnectedDeviceId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the second device in the connection.'),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the first device.'),
          ),
        ),
        ConnectedLinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the second device.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    )
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdDevices: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceIds: v.optional(v.array(DeviceIdSchema)),
        siteId: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdDevices: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        AWSLocation: v.optional(
          v.pipe(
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
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The type of the device.'),
          ),
        ),
        Vendor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        Model: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        SerialNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        Location: v.optional(
          v.pipe(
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
          ),
        ),
        SiteId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the site.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    )
    .output(CreateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          globalNetworkIds: v.array(GlobalNetworkIdSchema),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(DescribeGlobalNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
          Tags: v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        }),
      ),
    )
    .output(CreateGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinks: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        linkIds: v.optional(v.array(LinkIdSchema)),
        siteId: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        ),
        type: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        provider: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinks: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            ),
          ),
        ),
        Bandwidth: v.pipe(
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
        ),
        Provider: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters. Cannot include the following characters: | \\ ^</p>',
            ),
          ),
        ),
        SiteId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description('The ID of the site.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    )
    .output(CreateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdSites: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        siteIds: v.optional(v.array(SiteIdSchema)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetSitesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdSites: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Location: v.optional(
          v.pipe(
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
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('The tags to apply to the resource during creation.'),
          ),
        ),
      }),
    )
    .output(CreateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectionId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(DeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectionId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        LinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the first device in the connection.'),
          ),
        ),
        ConnectedLinkId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the link for the second device in the connection.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the connection.</p> <p>Length Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    )
    .output(DeleteDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        AWSLocation: v.optional(
          v.pipe(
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
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the device.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The type of the device.'),
          ),
        ),
        Vendor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The vendor of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        Model: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The model of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        SerialNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The serial number of the device.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        Location: v.optional(
          v.pipe(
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
          ),
        ),
        SiteId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
            v.description('The ID of the site.'),
          ),
        ),
      }),
    )
    .output(UpdateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(DeleteGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the global network.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateGlobalNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    )
    .output(DeleteLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of the link.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The type of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
        Bandwidth: v.optional(
          v.pipe(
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
          ),
        ),
        Provider: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>The provider of the link.</p> <p>Constraints: Maximum length of 128 characters.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    )
    .output(DeleteSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        siteId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description(
              '<p>A description of your site.</p> <p>Constraints: Maximum length of 256 characters.</p>',
            ),
          ),
        ),
        Location: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(UpdateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        transitGatewayArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
      }),
    )
    .output(DeregisterTransitGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        connectPeerId: v.pipe(
          v.string(),
          v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(DisassociateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        customerGatewayArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(500),
        ),
      }),
    )
    .output(DisassociateCustomerGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        deviceId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        linkId: v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
      }),
    )
    .output(DisassociateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn:
    t.procedure
      .input(
        v.object({
          globalNetworkId: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          transitGatewayConnectPeerArn: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(500),
          ),
        }),
      )
      .output(DisassociateTransitGatewayConnectPeerResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceCount: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        resourceType: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetNetworkResourceCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceRelationships: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        coreNetworkId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
        ),
        registeredGatewayArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        awsRegion: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
        ),
        accountId: v.optional(v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12))),
        resourceType: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        resourceArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetNetworkResourceRelationshipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResources: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        coreNetworkId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
        ),
        registeredGatewayArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        awsRegion: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
        ),
        accountId: v.optional(v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12))),
        resourceType: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        resourceArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetNetworkResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdNetworkRoutes: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        RouteTableIdentifier: v.pipe(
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
        ),
        ExactCidrMatches: v.optional(
          v.pipe(v.array(ConstrainedStringSchema), v.description('An exact CIDR block.')),
        ),
        LongestPrefixMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description(
              'The most specific route that matches the traffic (longest prefix match).',
            ),
          ),
        ),
        SubnetOfMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description('The routes with a subnet that match the specified CIDR filter.'),
          ),
        ),
        SupernetOfMatches: v.optional(
          v.pipe(
            v.array(ConstrainedStringSchema),
            v.description(
              'The routes with a CIDR that encompasses the CIDR filter. Example: If you specify 10.0.1.0/30, then the result returns 10.0.1.0/29.',
            ),
          ),
        ),
        PrefixListIds: v.optional(
          v.pipe(v.array(ConstrainedStringSchema), v.description('The IDs of the prefix lists.')),
        ),
        States: v.optional(v.pipe(v.array(RouteStateSchema), v.description('The route states.'))),
        Types: v.optional(v.pipe(v.array(RouteTypeSchema), v.description('The route types.'))),
        DestinationFilters: v.optional(
          v.pipe(
            v.record(v.string(), FilterValuesSchema),
            v.description(
              'Filter by route table destination. Possible Values: TRANSIT_GATEWAY_ATTACHMENT_ID, RESOURCE_ID, or RESOURCE_TYPE.',
            ),
          ),
        ),
      }),
    )
    .output(GetNetworkRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkTelemetry: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        coreNetworkId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
        ),
        registeredGatewayArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        awsRegion: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
        ),
        accountId: v.optional(v.pipe(v.string(), v.regex(/[\s\S]*/), v.codePoints(12))),
        resourceType: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
        ),
        resourceArn: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(1500)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetNetworkTelemetryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        routeAnalysisId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(GetRouteAnalysisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        transitGatewayArns: v.optional(v.array(TransitGatewayArnSchema)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetTransitGatewayRegistrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        TransitGatewayArn: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('The Amazon Resource Name (ARN) of the transit gateway.'),
        ),
      }),
    )
    .output(RegisterTransitGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdRouteAnalyses: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        Source: v.pipe(
          v.partial(
            v.object({
              TransitGatewayAttachmentArn: v.intersect([
                TransitGatewayAttachmentArnSchema,
                v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
              ]),
              IpAddress: v.intersect([
                IPAddressSchema,
                v.pipe(v.any(), v.description('The IP address.')),
              ]),
            }),
          ),
          v.description('Describes a source or a destination.'),
        ),
        Destination: v.pipe(
          v.partial(
            v.object({
              TransitGatewayAttachmentArn: v.intersect([
                TransitGatewayAttachmentArnSchema,
                v.pipe(v.any(), v.description('The ARN of the transit gateway attachment.')),
              ]),
              IpAddress: v.intersect([
                IPAddressSchema,
                v.pipe(v.any(), v.description('The IP address.')),
              ]),
            }),
          ),
          v.description('Describes a source or a destination.'),
        ),
        IncludeReturnPath: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to analyze the return path. The default is <code>false</code>.',
            ),
          ),
        ),
        UseMiddleboxes: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to include the location of middlebox appliances in the route analysis. The default is <code>false</code>.',
            ),
          ),
        ),
      }),
    )
    .output(StartRouteAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata: t.procedure
    .input(
      v.object({
        globalNetworkId: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        resourceArn: v.pipe(
          v.string(),
          v.regex(/[\s\S]*/),
          v.minCodePoints(0),
          v.maxCodePoints(1500),
        ),
        Metadata: v.pipe(
          v.record(v.string(), ConstrainedStringSchema),
          v.description('The resource metadata.'),
        ),
      }),
    )
    .output(UpdateNetworkResourceMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
