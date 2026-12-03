import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
      ThingArn: v.pipe(
        v.string(),
        v.description('The ARN of the thing to associate with the wireless device.'),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      destinationName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
      ),
      deviceProfileId: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      serviceProfileId: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      wirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
      fuotaTaskId: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('The ID of a FUOTA task.')),
      ),
      multicastGroupId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Type: v.pipe(v.picklist(['Sidewalk', 'LoRaWAN']), v.description('The wireless device type.')),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The name of the new resource.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      DestinationName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
        v.description('The name of the destination to assign to the new wireless device.'),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
      ),
      LoRaWAN: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DevEui: v.intersect([
                DevEuiSchema,
                v.pipe(v.any(), v.description('The DevEUI value.')),
              ]),
              DeviceProfileId: v.intersect([
                DeviceProfileIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the device profile for the new wireless device.'),
                ),
              ]),
              ServiceProfileId: v.intersect([
                ServiceProfileIdSchema,
                v.pipe(v.any(), v.description('The ID of the service profile.')),
              ]),
              OtaaV1_1: v.intersect([
                OtaaV11Schema,
                v.pipe(v.any(), v.description('OTAA device object for v1.1 for create APIs')),
              ]),
              OtaaV1_0_x: v.intersect([
                OtaaV10XSchema,
                v.pipe(v.any(), v.description('OTAA device object for create APIs for v1.0.x')),
              ]),
              AbpV1_1: v.intersect([
                AbpV11Schema,
                v.pipe(v.any(), v.description('ABP device object for create APIs for v1.1')),
              ]),
              AbpV1_0_x: v.intersect([
                AbpV10XSchema,
                v.pipe(v.any(), v.description('LoRaWAN object for create APIs')),
              ]),
              FPorts: FPortsSchema,
            }),
          ),
          v.description('LoRaWAN object for create functions.'),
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
      Positioning: v.optional(
        v.pipe(
          v.picklist(['Enabled', 'Disabled']),
          v.description(
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          ),
        ),
      ),
      Sidewalk: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DeviceProfileId: v.intersect([
                DeviceProfileIdSchema,
                v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
              ]),
            }),
          ),
          v.description('Sidewalk object for creating a wireless device.'),
        ),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
      messageId: v.string(),
      WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
      DestinationName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description('The name of the new destination for the device.'),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The new name of the resource.'),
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
          v.partial(
            v.object({
              DeviceProfileId: v.intersect([
                DeviceProfileIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the device profile for the wireless device.'),
                ),
              ]),
              ServiceProfileId: v.intersect([
                ServiceProfileIdSchema,
                v.pipe(v.any(), v.description('The ID of the service profile.')),
              ]),
              AbpV1_1: v.intersect([
                UpdateAbpV11Schema,
                v.pipe(v.any(), v.description('ABP device object for update APIs for v1.1')),
              ]),
              AbpV1_0_x: v.intersect([
                UpdateAbpV10XSchema,
                v.pipe(v.any(), v.description('ABP device object for update APIs for v1.0.x')),
              ]),
              FPorts: v.intersect([
                UpdateFPortsSchema,
                v.pipe(
                  v.any(),
                  v.description('FPorts object for the positioning information of the device.'),
                ),
              ]),
            }),
          ),
          v.description('LoRaWAN object for update functions.'),
        ),
      ),
      Positioning: v.optional(
        v.pipe(
          v.picklist(['Enabled', 'Disabled']),
          v.description(
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          ),
        ),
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
    v.object({
      Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
      WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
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
    v.object({
      Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
      identifierType: v.picklist([
        'WirelessDeviceId',
        'DevEui',
        'ThingName',
        'SidewalkManufacturingSn',
      ]),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
      TransmitMode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
        v.description(
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        ),
      ),
      PayloadData: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
          v.maxCodePoints(2048),
        ),
        v.description('The binary to be sent to the end device, encoded in base64.'),
      ),
      WirelessMetadata: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LoRaWAN: v.intersect([
                LoRaWANSendDataToDeviceSchema,
                v.pipe(v.any(), v.description('LoRaWAN device info.')),
              ]),
              Sidewalk: v.intersect([
                SidewalkSendDataToDeviceSchema,
                v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
              ]),
            }),
          ),
          v.description('WirelessMetadata object.'),
        ),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
    }),
  )
  .output(TestWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
