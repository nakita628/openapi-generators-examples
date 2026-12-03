import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AbpV10XSchema,
  AbpV11Schema,
  AssociateWirelessDeviceWithThingResponseSchema,
  CreateWirelessDeviceResponseSchema,
  DeleteQueuedMessagesResponseSchema,
  DeleteWirelessDeviceResponseSchema,
  DeregisterWirelessDeviceResponseSchema,
  DevEuiSchema,
  DeviceProfileIdSchema,
  DisassociateWirelessDeviceFromThingResponseSchema,
  FPortsSchema,
  GetWirelessDeviceResponseSchema,
  GetWirelessDeviceStatisticsResponseSchema,
  ListQueuedMessagesResponseSchema,
  ListWirelessDevicesResponseSchema,
  LoRaWANSendDataToDeviceSchema,
  OtaaV10XSchema,
  OtaaV11Schema,
  SendDataToWirelessDeviceResponseSchema,
  ServiceProfileIdSchema,
  SidewalkSendDataToDeviceSchema,
  TagSchema,
  TestWirelessDeviceResponseSchema,
  UpdateAbpV10XSchema,
  UpdateAbpV11Schema,
  UpdateFPortsSchema,
  UpdateWirelessDeviceResponseSchema,
} from '../components'

export const putWirelessDevicesIdThing = os
  .route({
    method: 'PUT',
    path: '/wireless-devices/{Id}/thing',
    description: 'Associates a wireless device with a thing.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
      ThingArn: type('string').describe(
        'The ARN of the thing to associate with the wireless device.',
      ),
    }),
  )
  .output(AssociateWirelessDeviceWithThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessDevicesIdThing = os
  .route({
    method: 'DELETE',
    path: '/wireless-devices/{Id}/thing',
    description: 'Disassociates a wireless device from its currently associated thing.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(DisassociateWirelessDeviceFromThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessDevices = os
  .route({
    method: 'GET',
    path: '/wireless-devices',
    description: 'Lists the wireless devices registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'destinationName?': type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'deviceProfileId?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'serviceProfileId?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'wirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
      'fuotaTaskId?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      'multicastGroupId?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListWirelessDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessDevices = os
  .route({
    method: 'POST',
    path: '/wireless-devices',
    description: 'Provisions a wireless device.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Type: type("'Sidewalk' | 'LoRaWAN'").describe('The wireless device type.'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the new resource.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      DestinationName: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the destination to assign to the new wireless device.'),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
      'LoRaWAN?': type({
        'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
        'DeviceProfileId?': type(DeviceProfileIdSchema).and(
          type('unknown').describe('The ID of the device profile for the new wireless device.'),
        ),
        'ServiceProfileId?': type(ServiceProfileIdSchema).and(
          type('unknown').describe('The ID of the service profile.'),
        ),
        'OtaaV1_1?': type(OtaaV11Schema).and(
          type('unknown').describe('OTAA device object for v1.1 for create APIs'),
        ),
        'OtaaV1_0_x?': type(OtaaV10XSchema).and(
          type('unknown').describe('OTAA device object for create APIs for v1.0.x'),
        ),
        'AbpV1_1?': type(AbpV11Schema).and(
          type('unknown').describe('ABP device object for create APIs for v1.1'),
        ),
        'AbpV1_0_x?': type(AbpV10XSchema).and(
          type('unknown').describe('LoRaWAN object for create APIs'),
        ),
        'FPorts?': FPortsSchema,
      }).describe('LoRaWAN object for create functions.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'Positioning?': type("'Enabled' | 'Disabled'").describe(
        'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
      ),
      'Sidewalk?': type({
        'DeviceProfileId?': type(DeviceProfileIdSchema).and(
          type('unknown').describe('The ID of the Sidewalk device profile.'),
        ),
      }).describe('Sidewalk object for creating a wireless device.'),
    }),
  )
  .output(CreateWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessDevicesIdDataMessageId = os
  .route({
    method: 'DELETE',
    path: '/wireless-devices/{Id}/data#messageId',
    description: 'Remove queued messages from the downlink queue.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
      messageId: type('string'),
      'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
    }),
  )
  .output(DeleteQueuedMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessDevicesId = os
  .route({
    method: 'DELETE',
    path: '/wireless-devices/{Id}',
    description: 'Deletes a wireless device.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(DeleteWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessDevicesId = os
  .route({
    method: 'PATCH',
    path: '/wireless-devices/{Id}',
    description: 'Updates properties of a wireless device.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
      'DestinationName?': type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the new destination for the device.'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The new name of the resource.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'LoRaWAN?': type({
        'DeviceProfileId?': type(DeviceProfileIdSchema).and(
          type('unknown').describe('The ID of the device profile for the wireless device.'),
        ),
        'ServiceProfileId?': type(ServiceProfileIdSchema).and(
          type('unknown').describe('The ID of the service profile.'),
        ),
        'AbpV1_1?': type(UpdateAbpV11Schema).and(
          type('unknown').describe('ABP device object for update APIs for v1.1'),
        ),
        'AbpV1_0_x?': type(UpdateAbpV10XSchema).and(
          type('unknown').describe('ABP device object for update APIs for v1.0.x'),
        ),
        'FPorts?': type(UpdateFPortsSchema).and(
          type('unknown').describe('FPorts object for the positioning information of the device.'),
        ),
      }).describe('LoRaWAN object for update functions.'),
      'Positioning?': type("'Enabled' | 'Disabled'").describe(
        'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
      ),
    }),
  )
  .output(UpdateWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessDevicesIdentifierDeregister = os
  .route({
    method: 'PATCH',
    path: '/wireless-devices/{Identifier}/deregister',
    description: 'Deregister a wireless device from AWS IoT Wireless.',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
    }),
  )
  .output(DeregisterWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessDevicesIdentifierIdentifierType = os
  .route({
    method: 'GET',
    path: '/wireless-devices/{Identifier}#identifierType',
    description: 'Gets information about a wireless device.',
    successDescription: 'Success',
  })
  .input(
    type({
      Identifier: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      identifierType: type(
        "'WirelessDeviceId' | 'DevEui' | 'ThingName' | 'SidewalkManufacturingSn'",
      ),
    }),
  )
  .output(GetWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessDevicesIdStatistics = os
  .route({
    method: 'GET',
    path: '/wireless-devices/{Id}/statistics',
    description: 'Gets operating information about a wireless device.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(GetWirelessDeviceStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessDevicesIdData = os
  .route({
    method: 'GET',
    path: '/wireless-devices/{Id}/data',
    description: 'List queued messages in the downlink queue.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListQueuedMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessDevicesIdData = os
  .route({
    method: 'POST',
    path: '/wireless-devices/{Id}/data',
    description: 'Sends a decrypted application data frame to a device.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
      TransmitMode: type('number.integer >= 0 & number.integer <= 1').describe(
        'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
      ),
      PayloadData: type('string')
        .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The binary to be sent to the end device, encoded in base64.'),
      'WirelessMetadata?': type({
        'LoRaWAN?': type(LoRaWANSendDataToDeviceSchema).and(
          type('unknown').describe('LoRaWAN device info.'),
        ),
        'Sidewalk?': type(SidewalkSendDataToDeviceSchema).and(
          type('unknown').describe('The Sidewalk account credentials.'),
        ),
      }).describe('WirelessMetadata object.'),
    }),
  )
  .output(SendDataToWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessDevicesIdTest = os
  .route({
    method: 'POST',
    path: '/wireless-devices/{Id}/test',
    description:
      'Simulates a provisioned device by sending an uplink data payload of <code>Hello</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(TestWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
