import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociateMulticastGroupWithFuotaTaskResponseSchema,
  AssociateWirelessDeviceWithFuotaTaskResponseSchema,
  CreateFuotaTaskResponseSchema,
  DeleteFuotaTaskResponseSchema,
  DisassociateMulticastGroupFromFuotaTaskResponseSchema,
  DisassociateWirelessDeviceFromFuotaTaskResponseSchema,
  GetFuotaTaskResponseSchema,
  ListFuotaTasksResponseSchema,
  ListMulticastGroupsByFuotaTaskResponseSchema,
  StartFuotaTaskResponseSchema,
  StartTimeSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateFuotaTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const fuotaTasksRouter = t.router({
  putFuotaTasksIdMulticastGroup: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
      }),
    )
    .output(AssociateMulticastGroupWithFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFuotaTasksIdWirelessDevice: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
      }),
    )
    .output(AssociateWirelessDeviceWithFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasks: t.procedure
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
    .output(ListFuotaTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFuotaTasks: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of a FUOTA task.' })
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
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          }),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasksId: t.procedure
    .input(z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }))
    .output(GetFuotaTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFuotaTasksId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        LoRaWAN: z
          .object({ StartTime: StartTimeSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })
          .exactOptional(),
      }),
    )
    .output(StartFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksId: t.procedure
    .input(z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }))
    .output(DeleteFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFuotaTasksId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of a FUOTA task.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          })
          .exactOptional(),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksIdMulticastGroupsMulticastGroupId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
      }),
    )
    .output(DisassociateMulticastGroupFromFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
      }),
    )
    .output(DisassociateWirelessDeviceFromFuotaTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasksIdMulticastGroups: t.procedure
    .input(
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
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
    .output(ListMulticastGroupsByFuotaTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
