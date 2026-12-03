import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    )
    .output(AssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsIdSession: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
    )
    .output(GetMulticastGroupSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMulticastGroupsIdSession: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        LoRaWAN: v.pipe(
          v.partial(
            v.object({
              DlDr: DlDrSchema,
              DlFreq: DlFreqSchema,
              SessionStartTime: SessionStartTimeTimestampSchema,
              SessionTimeout: SessionTimeoutSchema,
              PingSlotPeriod: v.intersect([
                PingSlotPeriodSchema,
                v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
              ]),
            }),
          ),
          v.description('The LoRaWAN information used with the multicast session.'),
        ),
      }),
    )
    .output(StartMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdSession: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
    )
    .output(CancelMulticastGroupSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroups: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListMulticastGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroups: t.procedure
    .input(
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.pipe(
          v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
          v.description('The LoRaWAN information that is to be used with the multicast group.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
    )
    .output(GetMulticastGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      }),
    )
    .output(DeleteMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
            v.description('The LoRaWAN information that is to be used with the multicast group.'),
          ),
        ),
      }),
    )
    .output(UpdateMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    )
    .output(DisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdData: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.pipe(
          v.partial(v.object({ LoRaWAN: LoRaWANMulticastMetadataSchema })),
          v.description('Wireless metadata that is to be sent to multicast group.'),
        ),
      }),
    )
    .output(SendDataToMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdBulk: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        QueryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    )
    .output(StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsIdBulk: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        QueryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    )
    .output(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
