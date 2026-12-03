import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
      ThingArn: z
        .string()
        .meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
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
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
      destinationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .exactOptional(),
      deviceProfileId: z.string().max(256).exactOptional(),
      serviceProfileId: z.string().max(256).exactOptional(),
      wirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
      fuotaTaskId: z
        .string()
        .max(256)
        .meta({ description: 'The ID of a FUOTA task.' })
        .exactOptional(),
      multicastGroupId: z
        .string()
        .max(256)
        .meta({ description: 'The ID of the multicast group.' })
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      Type: z.enum(['Sidewalk', 'LoRaWAN']).meta({ description: 'The wireless device type.' }),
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
      DestinationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .meta({ description: 'The name of the destination to assign to the new wireless device.' }),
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
          DevEui: z
            .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
            .exactOptional(),
          DeviceProfileId: z
            .intersection(
              DeviceProfileIdSchema,
              z
                .any()
                .meta({ description: 'The ID of the device profile for the new wireless device.' }),
            )
            .exactOptional(),
          ServiceProfileId: z
            .intersection(
              ServiceProfileIdSchema,
              z.any().meta({ description: 'The ID of the service profile.' }),
            )
            .exactOptional(),
          OtaaV1_1: z
            .intersection(
              OtaaV11Schema,
              z.any().meta({ description: 'OTAA device object for v1.1 for create APIs' }),
            )
            .exactOptional(),
          OtaaV1_0_x: z
            .intersection(
              OtaaV10XSchema,
              z.any().meta({ description: 'OTAA device object for create APIs for v1.0.x' }),
            )
            .exactOptional(),
          AbpV1_1: z
            .intersection(
              AbpV11Schema,
              z.any().meta({ description: 'ABP device object for create APIs for v1.1' }),
            )
            .exactOptional(),
          AbpV1_0_x: z
            .intersection(
              AbpV10XSchema,
              z.any().meta({ description: 'LoRaWAN object for create APIs' }),
            )
            .exactOptional(),
          FPorts: FPortsSchema.exactOptional(),
        })
        .meta({ description: 'LoRaWAN object for create functions.' })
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
      Positioning: z
        .enum(['Enabled', 'Disabled'])
        .meta({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        })
        .exactOptional(),
      Sidewalk: z
        .object({
          DeviceProfileId: z
            .intersection(
              DeviceProfileIdSchema,
              z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Sidewalk object for creating a wireless device.' })
        .exactOptional(),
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
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
      messageId: z.string(),
      WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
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
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
      DestinationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .meta({ description: 'The name of the new destination for the device.' })
        .exactOptional(),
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
      LoRaWAN: z
        .object({
          DeviceProfileId: z
            .intersection(
              DeviceProfileIdSchema,
              z
                .any()
                .meta({ description: 'The ID of the device profile for the wireless device.' }),
            )
            .exactOptional(),
          ServiceProfileId: z
            .intersection(
              ServiceProfileIdSchema,
              z.any().meta({ description: 'The ID of the service profile.' }),
            )
            .exactOptional(),
          AbpV1_1: z
            .intersection(
              UpdateAbpV11Schema,
              z.any().meta({ description: 'ABP device object for update APIs for v1.1' }),
            )
            .exactOptional(),
          AbpV1_0_x: z
            .intersection(
              UpdateAbpV10XSchema,
              z.any().meta({ description: 'ABP device object for update APIs for v1.0.x' }),
            )
            .exactOptional(),
          FPorts: z
            .intersection(
              UpdateFPortsSchema,
              z
                .any()
                .meta({
                  description: 'FPorts object for the positioning information of the device.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'LoRaWAN object for update functions.' })
        .exactOptional(),
      Positioning: z
        .enum(['Enabled', 'Disabled'])
        .meta({
          description:
            'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        })
        .exactOptional(),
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
    z.object({
      Identifier: z.string().max(256),
      WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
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
    z.object({
      Identifier: z.string().max(256),
      identifierType: z.enum([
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
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
      nextToken: z.string().max(4096).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
      TransmitMode: z
        .int()
        .min(0)
        .max(1)
        .meta({
          description:
            'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        }),
      PayloadData: z
        .string()
        .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
        .max(2048)
        .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
      WirelessMetadata: z
        .object({
          LoRaWAN: z
            .intersection(
              LoRaWANSendDataToDeviceSchema,
              z.any().meta({ description: 'LoRaWAN device info.' }),
            )
            .exactOptional(),
          Sidewalk: z
            .intersection(
              SidewalkSendDataToDeviceSchema,
              z.any().meta({ description: 'The Sidewalk account credentials.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'WirelessMetadata object.' })
        .exactOptional(),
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
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
  )
  .output(TestWirelessDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
