import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SidewalkManufacturingSnSchema,
  StartSingleWirelessDeviceImportTaskResponseSchema,
  TagSchema,
} from '../components'

export const postWirelessSingleDeviceImportTask = os
  .route({
    method: 'POST',
    path: '/wireless_single_device_import_task',
    description: 'Start import task for a single wireless device.',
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
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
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
      DeviceName: z
        .string()
        .meta({
          description: 'The name of the wireless device for which an import task is being started.',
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
          SidewalkManufacturingSn: z
            .intersection(
              SidewalkManufacturingSnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Information about an import task created for an individual Sidewalk device.',
        }),
    }),
  )
  .output(StartSingleWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
