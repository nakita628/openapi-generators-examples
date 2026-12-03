import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const globalNetworksRouter = t.router({
  getGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectPeerIds: z.array(ConnectPeerIdSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnectPeerAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        customerGatewayArns: z.array(CustomerGatewayArnSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinkAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayConnectPeerArns: z.array(TransitGatewayConnectPeerArnSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdConnections: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        connectionIds: z.array(ConnectionIdSchema).exactOptional(),
        deviceId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdConnections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdDevices: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        deviceIds: z.array(DeviceIdSchema).exactOptional(),
        siteId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdDevices: t.procedure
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
    .output(CreateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworks: t.procedure
    .input(
      z.object({
        globalNetworkIds: z.array(GlobalNetworkIdSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdLinks: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        linkIds: z.array(LinkIdSchema).exactOptional(),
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdLinks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdSites: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        siteIds: z.array(SiteIdSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdSites: t.procedure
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
    .output(CreateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdConnectionsConnectionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdDevicesDeviceId: t.procedure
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
    .output(UpdateDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdLinksLinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdSitesSiteId: t.procedure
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
    .output(UpdateSiteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceCount: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResourceRelationships: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkResources: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdNetworkRoutes: t.procedure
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
    .output(GetNetworkRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdNetworkTelemetry: t.procedure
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
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
    .input(
      z.object({
        globalNetworkId: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(50),
        transitGatewayArns: z.array(TransitGatewayArnSchema).exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGlobalNetworksGlobalNetworkIdRouteAnalyses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
