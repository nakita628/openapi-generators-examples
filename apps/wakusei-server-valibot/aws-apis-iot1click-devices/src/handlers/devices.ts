import { os } from '@orpc/server'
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

export const getDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/devices/{deviceId}',
    description:
      'Given a device ID, returns a DescribeDeviceResponse object describing the\n details of the device.',
    successDescription: 'Success',
  })
  .input(v.object({ deviceId: v.string() }))
  .output(DescribeDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesDeviceIdFinalizeClaim = os
  .route({
    method: 'PUT',
    path: '/devices/{deviceId}/finalize-claim',
    description:
      '<p>Given a device ID, finalizes the claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMethods = os
  .route({
    method: 'GET',
    path: '/devices/{deviceId}/methods',
    description: 'Given a device ID, returns the invokable methods associated with the device.',
    successDescription: 'Success',
  })
  .input(v.object({ deviceId: v.string() }))
  .output(GetDeviceMethodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdMethods = os
  .route({
    method: 'POST',
    path: '/devices/{deviceId}/methods',
    description:
      'Given a device ID, issues a request to invoke a named device method (with possible\n parameters). See the "Example POST" code snippet below.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesDeviceIdInitiateClaim = os
  .route({
    method: 'PUT',
    path: '/devices/{deviceId}/initiate-claim',
    description:
      '<p>Given a device ID, initiates a claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
    successDescription: 'Success',
  })
  .input(v.object({ deviceId: v.string() }))
  .output(InitiateDeviceClaimResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdEventsFromTimeStampToTimeStamp = os
  .route({
    method: 'GET',
    path: '/devices/{deviceId}/events#fromTimeStamp&toTimeStamp',
    description:
      'Using a device ID, returns a DeviceEventsResponse object containing an\n array of events for the device.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      deviceId: v.string(),
      fromTimeStamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    description: 'Lists the 1-Click compatible devices associated with your AWS account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      deviceType: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesDeviceIdUnclaim = os
  .route({
    method: 'PUT',
    path: '/devices/{deviceId}/unclaim',
    description: 'Disassociates a device from your AWS account using its device ID.',
    successDescription: 'Success',
  })
  .input(v.object({ deviceId: v.string() }))
  .output(UnclaimDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesDeviceIdState = os
  .route({
    method: 'PUT',
    path: '/devices/{deviceId}/state',
    description:
      'Using a Boolean value (true or false), this operation\n enables or disables the device given a device ID.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
