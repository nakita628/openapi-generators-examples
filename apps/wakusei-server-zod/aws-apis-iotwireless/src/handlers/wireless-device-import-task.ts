import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeleteWirelessDeviceImportTaskResponseSchema,
  DeviceCreationFileSchema,
  GetWirelessDeviceImportTaskResponseSchema,
  RoleSchema,
  StartWirelessDeviceImportTaskResponseSchema,
  TagSchema,
  UpdateWirelessDeviceImportTaskResponseSchema,
} from '../components'

export const getWirelessDeviceImportTaskId = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_task/{Id}',
    description:
      'Get information about an import task and count of device onboarding summary information for the import task.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessDeviceImportTaskId = os
  .route({
    method: 'DELETE',
    path: '/wireless_device_import_task/{Id}',
    description: 'Delete an import task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DeleteWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessDeviceImportTaskId = os
  .route({
    method: 'PATCH',
    path: '/wireless_device_import_task/{Id}',
    description: 'Update an import task to add more devices to the task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z.string().max(256),
      Sidewalk: z
        .object({
          DeviceCreationFile: z
            .intersection(
              DeviceCreationFileSchema,
              z
                .any()
                .meta({
                  description:
                    "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Sidewalk object information for updating an import task.' }),
    }),
  )
  .output(UpdateWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessDeviceImportTask = os
  .route({
    method: 'POST',
    path: '/wireless_device_import_task',
    description:
      'Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .meta({
          description:
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
        }),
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
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
      Sidewalk: z
        .object({
          DeviceCreationFile: z
            .intersection(
              DeviceCreationFileSchema,
              z
                .any()
                .meta({
                  description:
                    "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                }),
            )
            .exactOptional(),
          Role: z
            .intersection(
              RoleSchema,
              z
                .any()
                .meta({
                  description:
                    'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about an import task created for bulk provisioning.' }),
    }),
  )
  .output(StartWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
