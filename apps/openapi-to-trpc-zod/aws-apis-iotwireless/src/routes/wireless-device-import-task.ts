import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const wirelessDeviceImportTaskRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessDeviceImportTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDeviceImportTaskId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteWirelessDeviceImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessDeviceImportTaskId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDeviceImportTask: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
