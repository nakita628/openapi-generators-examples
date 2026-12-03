import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      WirelessDeviceId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      LoRaWAN: type({
        'DlDr?': DlDrSchema,
        'DlFreq?': DlFreqSchema,
        'SessionStartTime?': SessionStartTimeTimestampSchema,
        'SessionTimeout?': SessionTimeoutSchema,
        'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
          type('unknown').describe('The PingSlotPeriod value.'),
        ),
      }).describe('The LoRaWAN information used with the multicast session.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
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
    type({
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
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the multicast group.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
      LoRaWAN: type({ 'RfRegion?': SupportedRfRegionSchema, 'DlClass?': DlClassSchema }).describe(
        'The LoRaWAN information that is to be used with the multicast group.',
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the multicast group.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'LoRaWAN?': type({
        'RfRegion?': SupportedRfRegionSchema,
        'DlClass?': DlClassSchema,
      }).describe('The LoRaWAN information that is to be used with the multicast group.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      WirelessDeviceId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      PayloadData: type('string')
        .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The binary to be sent to the end device, encoded in base64.'),
      WirelessMetadata: type({ 'LoRaWAN?': LoRaWANMulticastMetadataSchema }).describe(
        'Wireless metadata that is to be sent to multicast group.',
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      'QueryString?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
        ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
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
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
      'QueryString?': type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
        ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
    }),
  )
  .output(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
