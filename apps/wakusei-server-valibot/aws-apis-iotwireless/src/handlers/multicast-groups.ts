import { os } from '@orpc/server'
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

export const putMulticastGroupsIdWirelessDevice = os
  .route({
    method: 'PUT',
    path: '/multicast-groups/{Id}/wireless-device',
    description: 'Associates a wireless device with a multicast group.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMulticastGroupsIdSession = os
  .route({
    method: 'GET',
    path: '/multicast-groups/{Id}/session',
    description: 'Gets information about a multicast group session.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
    }),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
    }),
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
    v.object({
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
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMulticastGroupsId = os
  .route({
    method: 'GET',
    path: '/multicast-groups/{Id}',
    description: 'Gets information about a multicast group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
    }),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
    }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
