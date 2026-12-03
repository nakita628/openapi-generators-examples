import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateWirelessDeviceWithMulticastGroupResponseSchema,
  CancelMulticastGroupSessionResponseSchema,
  CreateMulticastGroupResponseSchema,
  DeleteMulticastGroupResponseSchema,
  DisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  DlClassSchema,
  DlDrSchema,
  DlFreqSchema,
  GetMulticastGroupResponseSchema,
  GetMulticastGroupSessionResponseSchema,
  ListMulticastGroupsResponseSchema,
  LoRaWANMulticastMetadataSchema,
  PingSlotPeriodSchema,
  SendDataToMulticastGroupResponseSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
  StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  StartMulticastGroupSessionResponseSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateMulticastGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const multicastGroupsRouter = t.router({
  putMulticastGroupsIdWirelessDevice: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
      }),
    )
    .output(AssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsIdSession: t.procedure
    .input(
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
    )
    .output(GetMulticastGroupSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMulticastGroupsIdSession: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        LoRaWAN: z
          .object({
            DlDr: DlDrSchema.exactOptional(),
            DlFreq: DlFreqSchema.exactOptional(),
            SessionStartTime: SessionStartTimeTimestampSchema.exactOptional(),
            SessionTimeout: SessionTimeoutSchema.exactOptional(),
            PingSlotPeriod: z
              .intersection(
                PingSlotPeriodSchema,
                z.any().meta({ description: 'The PingSlotPeriod value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The LoRaWAN information used with the multicast session.' }),
      }),
    )
    .output(StartMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdSession: t.procedure
    .input(
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
    )
    .output(CancelMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroups: t.procedure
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
    .output(ListMulticastGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroups: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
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
        LoRaWAN: z
          .object({
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsId: t.procedure
    .input(
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
    )
    .output(GetMulticastGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsId: t.procedure
    .input(
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
    )
    .output(DeleteMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
      }),
    )
    .output(DisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdData: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        PayloadData: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .max(2048)
          .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
        WirelessMetadata: z
          .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
          .meta({ description: 'Wireless metadata that is to be sent to multicast group.' }),
      }),
    )
    .output(SendDataToMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdBulk: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
      }),
    )
    .output(StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsIdBulk: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
      }),
    )
    .output(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
