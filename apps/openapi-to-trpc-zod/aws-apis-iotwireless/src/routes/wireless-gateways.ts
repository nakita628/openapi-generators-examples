import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateWirelessGatewayWithCertificateResponseSchema,
  AssociateWirelessGatewayWithThingResponseSchema,
  BeaconingSchema,
  CreateWirelessGatewayResponseSchema,
  CreateWirelessGatewayTaskResponseSchema,
  DeleteWirelessGatewayResponseSchema,
  DeleteWirelessGatewayTaskResponseSchema,
  DisassociateWirelessGatewayFromCertificateResponseSchema,
  DisassociateWirelessGatewayFromThingResponseSchema,
  GatewayEuiSchema,
  GatewayMaxEirpSchema,
  GetWirelessGatewayCertificateResponseSchema,
  GetWirelessGatewayFirmwareInformationResponseSchema,
  GetWirelessGatewayResponseSchema,
  GetWirelessGatewayStatisticsResponseSchema,
  GetWirelessGatewayTaskResponseSchema,
  JoinEuiFiltersSchema,
  JoinEuiRangeSchema,
  ListWirelessGatewaysResponseSchema,
  NetIdFiltersSchema,
  NetIdSchema,
  RfRegionSchema,
  SubBandsSchema,
  TagSchema,
  UpdateWirelessGatewayResponseSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessGatewaysRouter = t.router({
  getWirelessGatewaysIdCertificate: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayCertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessGatewaysIdCertificate: t.procedure
    .input(
      z.object({
        Id: z.string().max(256),
        IotCertificateId: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description: 'The ID of the certificate to associate with the wireless gateway.',
          }),
      }),
    )
    .output(AssociateWirelessGatewayWithCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdCertificate: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DisassociateWirelessGatewayFromCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessGatewaysIdThing: t.procedure
    .input(
      z.object({
        Id: z.string().max(256),
        ThingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
      }),
    )
    .output(AssociateWirelessGatewayWithThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdThing: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DisassociateWirelessGatewayFromThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGateways: t.procedure
    .input(
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListWirelessGatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGateways: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            GatewayEui: z
              .intersection(
                GatewayEuiSchema,
                z.any().meta({ description: "The gateway's EUI value." }),
              )
              .exactOptional(),
            RfRegion: z
              .intersection(
                RfRegionSchema,
                z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
              )
              .exactOptional(),
            JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
            NetIdFilters: NetIdFiltersSchema.exactOptional(),
            SubBands: SubBandsSchema.exactOptional(),
            Beaconing: z
              .intersection(
                BeaconingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Beaconing object information, which consists of the data rate and frequency parameters.',
                  }),
              )
              .exactOptional(),
            MaxEirp: z
              .intersection(
                GatewayMaxEirpSchema,
                z.any().meta({ description: 'The MaxEIRP value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWANGateway object.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdTasks: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGatewaysIdTasks: t.procedure
    .input(
      z.object({
        Id: z.string().max(256),
        WirelessGatewayTaskDefinitionId: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36)
          .meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
      }),
    )
    .output(CreateWirelessGatewayTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdTasks: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteWirelessGatewayTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessGatewaysId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The new name of the resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        JoinEuiFilters: z
          .array(JoinEuiRangeSchema)
          .min(0)
          .max(3)
          .meta({
            description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
          })
          .exactOptional(),
        NetIdFilters: z
          .array(NetIdSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
          })
          .exactOptional(),
        MaxEirp: z
          .float32()
          .min(0)
          .max(30)
          .meta({ description: 'The MaxEIRP value.' })
          .exactOptional(),
      }),
    )
    .output(UpdateWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdentifierIdentifierType: t.procedure
    .input(
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
      }),
    )
    .output(GetWirelessGatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdFirmwareInformation: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayFirmwareInformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdStatistics: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
