import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      MulticastGroupId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      WirelessDeviceId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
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
    v.object({
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The name of a FUOTA task.'),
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
      LoRaWAN: v.optional(
        v.pipe(
          v.partial(v.object({ RfRegion: SupportedRfRegionSchema })),
          v.description('The LoRaWAN information used with a FUOTA task.'),
        ),
      ),
      FirmwareUpdateImage: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
        ),
      ),
      FirmwareUpdateRole: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description('The firmware update role that is to be used with a FUOTA task.'),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ),
      RedundancyPercent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description(
            'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          ),
        ),
      ),
      FragmentSizeBytes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          ),
        ),
      ),
      FragmentIntervalMS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          ),
        ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      LoRaWAN: v.optional(
        v.pipe(
          v.partial(v.object({ StartTime: StartTimeSchema })),
          v.description('The LoRaWAN information used to start a FUOTA task.'),
        ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The name of a FUOTA task.'),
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
          v.partial(v.object({ RfRegion: SupportedRfRegionSchema })),
          v.description('The LoRaWAN information used with a FUOTA task.'),
        ),
      ),
      FirmwareUpdateImage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description(
            'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          ),
        ),
      ),
      FirmwareUpdateRole: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The firmware update role that is to be used with a FUOTA task.'),
        ),
      ),
      RedundancyPercent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description(
            'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          ),
        ),
      ),
      FragmentSizeBytes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          ),
        ),
      ),
      FragmentIntervalMS: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          ),
        ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      MulticastGroupId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the multicast group.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
      ),
      WirelessDeviceId: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of the wireless device.'),
      ),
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
    v.object({
      Id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The ID of a FUOTA task.'),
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
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListMulticastGroupsByFuotaTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
