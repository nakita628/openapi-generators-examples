import { os } from '@orpc/server'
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

export const putMulticastGroupsIdWirelessDevice = os
  .route({
    method: 'PUT',
    path: '/multicast-groups/{Id}/wireless-device',
    description: 'Associates a wireless device with a multicast group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
      WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
    }),
  )
  .output(AssociateWirelessDeviceWithMulticastGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMulticastGroupsIdSession = os
  .route({
    method: 'GET',
    path: '/multicast-groups/{Id}/session',
    description: 'Gets information about a multicast group session.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
  )
  .output(GetMulticastGroupSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMulticastGroupsIdSession = os
  .route({
    method: 'PUT',
    path: '/multicast-groups/{Id}/session',
    description: 'Starts a multicast group session.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMulticastGroupsIdSession = os
  .route({
    method: 'DELETE',
    path: '/multicast-groups/{Id}/session',
    description: 'Cancels an existing multicast group session.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
  )
  .output(CancelMulticastGroupSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMulticastGroups = os
  .route({
    method: 'GET',
    path: '/multicast-groups',
    description: 'Lists the multicast groups registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().max(4096).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListMulticastGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMulticastGroups = os
  .route({
    method: 'POST',
    path: '/multicast-groups',
    description: 'Creates a multicast group.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMulticastGroupsId = os
  .route({
    method: 'GET',
    path: '/multicast-groups/{Id}',
    description: 'Gets information about a multicast group.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
  )
  .output(GetMulticastGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMulticastGroupsId = os
  .route({
    method: 'DELETE',
    path: '/multicast-groups/{Id}',
    description: 'Deletes a multicast group if it is not in use by a fuota task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
  )
  .output(DeleteMulticastGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMulticastGroupsId = os
  .route({
    method: 'PATCH',
    path: '/multicast-groups/{Id}',
    description: 'Updates properties of a multicast group session.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId = os
  .route({
    method: 'DELETE',
    path: '/multicast-groups/{Id}/wireless-devices/{WirelessDeviceId}',
    description: 'Disassociates a wireless device from a multicast group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
      WirelessDeviceId: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
    }),
  )
  .output(DisassociateWirelessDeviceFromMulticastGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMulticastGroupsIdData = os
  .route({
    method: 'POST',
    path: '/multicast-groups/{Id}/data',
    description: 'Sends the specified data to a multicast group.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMulticastGroupsIdBulk = os
  .route({
    method: 'POST',
    path: '/multicast-groups/{Id}/bulk',
    description:
      'Starts a bulk disassociatin of all qualifying wireless devices from a multicast group.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMulticastGroupsIdBulk = os
  .route({
    method: 'PATCH',
    path: '/multicast-groups/{Id}/bulk',
    description:
      'Starts a bulk association of all qualifying wireless devices with a multicast group.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
