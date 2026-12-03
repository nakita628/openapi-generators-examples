import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssociateMulticastGroupWithFuotaTaskResponseSchema,
  AssociateWirelessDeviceWithFuotaTaskResponseSchema,
  CreateFuotaTaskResponseSchema,
  DeleteFuotaTaskResponseSchema,
  DisassociateMulticastGroupFromFuotaTaskResponseSchema,
  DisassociateWirelessDeviceFromFuotaTaskResponseSchema,
  GetFuotaTaskResponseSchema,
  ListFuotaTasksResponseSchema,
  ListMulticastGroupsByFuotaTaskResponseSchema,
  StartFuotaTaskResponseSchema,
  StartTimeSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateFuotaTaskResponseSchema,
} from '../components'

export const putFuotaTasksIdMulticastGroup = os
  .route({
    method: 'PUT',
    path: '/fuota-tasks/{Id}/multicast-group',
    description: 'Associate a multicast group with a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      MulticastGroupId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
    }),
  )
  .output(AssociateMulticastGroupWithFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFuotaTasksIdWirelessDevice = os
  .route({
    method: 'PUT',
    path: '/fuota-tasks/{Id}/wireless-device',
    description: 'Associate a wireless device with a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      WirelessDeviceId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(AssociateWirelessDeviceWithFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFuotaTasks = os
  .route({
    method: 'GET',
    path: '/fuota-tasks',
    description: 'Lists the FUOTA tasks registered to your AWS account.',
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
  .output(ListFuotaTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFuotaTasks = os
  .route({
    method: 'POST',
    path: '/fuota-tasks',
    description: 'Creates a FUOTA task.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of a FUOTA task.'),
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
      'LoRaWAN?': type({ 'RfRegion?': SupportedRfRegionSchema }).describe(
        'The LoRaWAN information used with a FUOTA task.',
      ),
      FirmwareUpdateImage: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
        ),
      FirmwareUpdateRole: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The firmware update role that is to be used with a FUOTA task.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'RedundancyPercent?': type('number.integer >= 0 & number.integer <= 100').describe(
        'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      ),
      'FragmentSizeBytes?': type('number.integer >= 1').describe(
        'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      ),
      'FragmentIntervalMS?': type('number.integer >= 1').describe(
        "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      ),
    }),
  )
  .output(CreateFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFuotaTasksId = os
  .route({
    method: 'GET',
    path: '/fuota-tasks/{Id}',
    description: 'Gets information about a FUOTA task.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
    }),
  )
  .output(GetFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFuotaTasksId = os
  .route({
    method: 'PUT',
    path: '/fuota-tasks/{Id}',
    description: 'Starts a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      'LoRaWAN?': type({ 'StartTime?': StartTimeSchema }).describe(
        'The LoRaWAN information used to start a FUOTA task.',
      ),
    }),
  )
  .output(StartFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFuotaTasksId = os
  .route({
    method: 'DELETE',
    path: '/fuota-tasks/{Id}',
    description: 'Deletes a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
    }),
  )
  .output(DeleteFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFuotaTasksId = os
  .route({
    method: 'PATCH',
    path: '/fuota-tasks/{Id}',
    description: 'Updates properties of a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of a FUOTA task.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'LoRaWAN?': type({ 'RfRegion?': SupportedRfRegionSchema }).describe(
        'The LoRaWAN information used with a FUOTA task.',
      ),
      'FirmwareUpdateImage?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
        ),
      'FirmwareUpdateRole?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The firmware update role that is to be used with a FUOTA task.'),
      'RedundancyPercent?': type('number.integer >= 0 & number.integer <= 100').describe(
        'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
      ),
      'FragmentSizeBytes?': type('number.integer >= 1').describe(
        'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
      ),
      'FragmentIntervalMS?': type('number.integer >= 1').describe(
        "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
      ),
    }),
  )
  .output(UpdateFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFuotaTasksIdMulticastGroupsMulticastGroupId = os
  .route({
    method: 'DELETE',
    path: '/fuota-tasks/{Id}/multicast-groups/{MulticastGroupId}',
    description: 'Disassociates a multicast group from a fuota task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      MulticastGroupId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the multicast group.'),
    }),
  )
  .output(DisassociateMulticastGroupFromFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFuotaTasksIdWirelessDevicesWirelessDeviceId = os
  .route({
    method: 'DELETE',
    path: '/fuota-tasks/{Id}/wireless-devices/{WirelessDeviceId}',
    description: 'Disassociates a wireless device from a FUOTA task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
      WirelessDeviceId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the wireless device.'),
    }),
  )
  .output(DisassociateWirelessDeviceFromFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFuotaTasksIdMulticastGroups = os
  .route({
    method: 'GET',
    path: '/fuota-tasks/{Id}/multicast-groups',
    description: 'List all multicast groups associated with a fuota task.',
    successDescription: 'Success',
  })
  .input(
    type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of a FUOTA task.'),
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
  .output(ListMulticastGroupsByFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
