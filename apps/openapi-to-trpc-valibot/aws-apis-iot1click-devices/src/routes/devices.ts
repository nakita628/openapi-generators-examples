import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ deviceId: v.string() }))
    .output(DescribeDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdFinalizeClaim: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
            ),
          ),
        ),
      }),
    )
    .output(FinalizeDeviceClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMethods: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(GetDeviceMethodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMethods: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        deviceMethod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeviceType: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The type of the device, such as "button".')),
                ]),
                MethodName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the method applicable to the deviceType.'),
                  ),
                ]),
              }),
            ),
            v.description('The device method to invoke.'),
          ),
        ),
        deviceMethodParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('A JSON encoded string containing the device method request parameters.'),
          ),
        ),
      }),
    )
    .output(InvokeDeviceMethodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdInitiateClaim: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(InitiateDeviceClaimResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdEventsFromTimeStampToTimeStamp: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        fromTimeStamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        nextToken: v.optional(v.string()),
        toTimeStamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListDeviceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevices: t.procedure
    .input(
      v.partial(
        v.object({
          deviceType: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdUnclaim: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(UnclaimDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesDeviceIdState: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the device is enabled. If false, the device is\n disabled.'),
          ),
        ),
      }),
    )
    .output(UpdateDeviceStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
