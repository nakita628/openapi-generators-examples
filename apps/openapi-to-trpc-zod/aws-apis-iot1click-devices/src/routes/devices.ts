import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeDeviceResponseSchema,
  FinalizeDeviceClaimResponseSchema,
  GetDeviceMethodsResponseSchema,
  InitiateDeviceClaimResponseSchema,
  InvokeDeviceMethodResponseSchema,
  ListDeviceEventsResponseSchema,
  ListDevicesResponseSchema,
  StringSchema,
  UnclaimDeviceResponseSchema,
  UpdateDeviceStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesDeviceId: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(DescribeDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdFinalizeClaim: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
          })
          .exactOptional(),
      }),
    )
    .output(FinalizeDeviceClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMethods: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(GetDeviceMethodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMethods: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        deviceMethod: z
          .object({
            DeviceType: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The type of the device, such as "button".' }),
              )
              .exactOptional(),
            MethodName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The name of the method applicable to the deviceType.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The device method to invoke.' })
          .exactOptional(),
        deviceMethodParameters: z
          .string()
          .meta({
            description: 'A JSON encoded string containing the device method request parameters.',
          })
          .exactOptional(),
      }),
    )
    .output(InvokeDeviceMethodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdInitiateClaim: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(InitiateDeviceClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdEventsFromTimeStampToTimeStamp: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        fromTimeStamp: z.iso.datetime({ offset: true }),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
        toTimeStamp: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ListDeviceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevices: t.procedure
    .input(
      z.object({
        deviceType: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdUnclaim: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(UnclaimDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdState: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        enabled: z
          .boolean()
          .meta({
            description: 'If true, the device is enabled. If false, the device is\n disabled.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateDeviceStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
