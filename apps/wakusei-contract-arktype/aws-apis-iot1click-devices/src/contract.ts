import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ClaimDevicesByClaimCodeResponseSchema,
  DescribeDeviceResponseSchema,
  FinalizeDeviceClaimResponseSchema,
  GetDeviceMethodsResponseSchema,
  InitiateDeviceClaimResponseSchema,
  InvokeDeviceMethodResponseSchema,
  ListDeviceEventsResponseSchema,
  ListDevicesResponseSchema,
  ListTagsForResourceResponseSchema,
  StringSchema,
  UnclaimDeviceResponseSchema,
  UpdateDeviceStateResponseSchema,
} from './components'

export const contract = {
  putClaimsClaimCode: oc
    .route({
      method: 'PUT',
      path: '/claims/{claimCode}',
      description:
        'Adds device(s) to your account (i.e., claim one or more devices) if and only if you\n received a claim code with the device(s).',
      successDescription: 'Success',
    })
    .input(type({ claimCode: type('string') }))
    .output(ClaimDevicesByClaimCodeResponseSchema),
  getDevicesDeviceId: oc
    .route({
      method: 'GET',
      path: '/devices/{deviceId}',
      description:
        'Given a device ID, returns a DescribeDeviceResponse object describing the\n details of the device.',
      successDescription: 'Success',
    })
    .input(type({ deviceId: type('string') }))
    .output(DescribeDeviceResponseSchema),
  putDevicesDeviceIdFinalizeClaim: oc
    .route({
      method: 'PUT',
      path: '/devices/{deviceId}/finalize-claim',
      description:
        '<p>Given a device ID, finalizes the claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        deviceId: type('string'),
        'tags?': type({ '[string]': StringSchema }).describe(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      }),
    )
    .output(FinalizeDeviceClaimResponseSchema),
  getDevicesDeviceIdMethods: oc
    .route({
      method: 'GET',
      path: '/devices/{deviceId}/methods',
      description: 'Given a device ID, returns the invokable methods associated with the device.',
      successDescription: 'Success',
    })
    .input(type({ deviceId: type('string') }))
    .output(GetDeviceMethodsResponseSchema),
  postDevicesDeviceIdMethods: oc
    .route({
      method: 'POST',
      path: '/devices/{deviceId}/methods',
      description:
        'Given a device ID, issues a request to invoke a named device method (with possible\n parameters). See the "Example POST" code snippet below.',
      successDescription: 'Success',
    })
    .input(
      type({
        deviceId: type('string'),
        'deviceMethod?': type({
          'DeviceType?': type(StringSchema).and(
            type('unknown').describe('The type of the device, such as "button".'),
          ),
          'MethodName?': type(StringSchema).and(
            type('unknown').describe('The name of the method applicable to the deviceType.'),
          ),
        }).describe('The device method to invoke.'),
        'deviceMethodParameters?': type('string').describe(
          'A JSON encoded string containing the device method request parameters.',
        ),
      }),
    )
    .output(InvokeDeviceMethodResponseSchema),
  putDevicesDeviceIdInitiateClaim: oc
    .route({
      method: 'PUT',
      path: '/devices/{deviceId}/initiate-claim',
      description:
        '<p>Given a device ID, initiates a claim request for the associated device.</p><note>\n <p>Claiming a device consists of initiating a claim, then publishing a device event,\n and finalizing the claim. For a device of type button, a device event can\n be published by simply clicking the device.</p>\n </note>',
      successDescription: 'Success',
    })
    .input(type({ deviceId: type('string') }))
    .output(InitiateDeviceClaimResponseSchema),
  getDevicesDeviceIdEventsFromTimeStampToTimeStamp: oc
    .route({
      method: 'GET',
      path: '/devices/{deviceId}/events#fromTimeStamp&toTimeStamp',
      description:
        'Using a device ID, returns a DeviceEventsResponse object containing an\n array of events for the device.',
      successDescription: 'Success',
    })
    .input(
      type({
        deviceId: type('string'),
        fromTimeStamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'nextToken?': type('string'),
        toTimeStamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListDeviceEventsResponseSchema),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/devices',
      description: 'Lists the 1-Click compatible devices associated with your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'deviceType?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'nextToken?': type('string'),
      }),
    )
    .output(ListDevicesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource-arn}',
      description: 'Lists the tags associated with the specified resource ARN.',
      successDescription: 'Success',
    })
    .input(type({ 'resource-arn': type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resource-arn}',
      description:
        'Adds or updates the tags associated with the resource ARN. See <a href="https://docs.aws.amazon.com/iot-1-click/latest/developerguide/1click-appendix.html#1click-limits">AWS IoT 1-Click Service Limits</a> for the maximum number of tags allowed per\n resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'resource-arn': type('string'),
        tags: type({ '[string]': StringSchema }).describe(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      }),
    ),
  putDevicesDeviceIdUnclaim: oc
    .route({
      method: 'PUT',
      path: '/devices/{deviceId}/unclaim',
      description: 'Disassociates a device from your AWS account using its device ID.',
      successDescription: 'Success',
    })
    .input(type({ deviceId: type('string') }))
    .output(UnclaimDeviceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource-arn}#tagKeys',
      description:
        'Using tag keys, deletes the tags (key/value pairs) associated with the specified\n resource ARN.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'resource-arn': type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
  putDevicesDeviceIdState: oc
    .route({
      method: 'PUT',
      path: '/devices/{deviceId}/state',
      description:
        'Using a Boolean value (true or false), this operation\n enables or disables the device given a device ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        deviceId: type('string'),
        'enabled?': type('boolean').describe(
          'If true, the device is enabled. If false, the device is\n disabled.',
        ),
      }),
    )
    .output(UpdateDeviceStateResponseSchema),
}
