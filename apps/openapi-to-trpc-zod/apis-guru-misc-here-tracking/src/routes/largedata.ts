import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const largedataRouter = t.router({
  postLargedataV4: t.procedure
    .input(
      z
        .object({
          description: z
            .string()
            .min(1)
            .max(1000)
            .meta({ description: 'Large data object description' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Large data object name' })
            .exactOptional(),
        })
        .meta({
          description: 'Data upload creation request',
          examples: [{ description: 'Description for my large data', name: 'My large data' }],
        }),
    )
    .output(
      z
        .object({
          dataId: z
            .string()
            .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Large data object identifier' }),
        })
        .meta({
          description: 'Response to data upload creation request',
          examples: [{ dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' }],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DevicesTrackingIdMetadata: t.procedure
    .input(
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z
            .object({
              completedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Time when data upload was completed' })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Time when data upload was created' }),
              dataId: z
                .string()
                .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Large data object identifier' }),
              description: z
                .string()
                .min(1)
                .max(1000)
                .meta({ description: 'Large data object description' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Large data object name' })
                .exactOptional(),
              numberOfParts: z.int().meta({ description: 'Number of parts' }),
              size: z
                .int()
                .min(0)
                .meta({ description: 'Total size of the data in bytes' })
                .exactOptional(),
              status: z
                .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
                .meta({ description: 'State of the data upload' }),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'ID of the device that produced this data' }),
            })
            .meta({
              description: 'Metadata for a large data object',
              examples: [
                {
                  completedAt: '2021-05-28T12:10:00Z',
                  createdAt: '2021-05-28T11:40:00Z',
                  dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
                  description: 'Description for my large data',
                  name: 'My large data',
                  numberOfParts: 5,
                  size: 10000,
                  status: 'completed',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                },
              ],
            }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLargedataV4DataId: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
        abort: z
          .boolean()
          .default(false)
          .meta({ description: 'Flag telling if the data upload should be aborted' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLargedataV4DataId: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdData: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
        offset: z
          .int()
          .min(0)
          .meta({
            description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
          })
          .exactOptional(),
        count: z
          .int()
          .min(1)
          .max(10485760)
          .meta({ description: 'Number of bytes of the data to download' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdMetadata: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    )
    .output(
      z
        .object({
          completedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time when data upload was completed' })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time when data upload was created' }),
          dataId: z
            .string()
            .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Large data object identifier' }),
          description: z
            .string()
            .min(1)
            .max(1000)
            .meta({ description: 'Large data object description' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Large data object name' })
            .exactOptional(),
          numberOfParts: z.int().meta({ description: 'Number of parts' }),
          size: z
            .int()
            .min(0)
            .meta({ description: 'Total size of the data in bytes' })
            .exactOptional(),
          status: z
            .enum(['preparing', 'pending', 'ongoing', 'completed', 'failed'])
            .meta({ description: 'State of the data upload' }),
          trackingId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'ID of the device that produced this data' }),
        })
        .meta({
          description: 'Metadata for a large data object',
          examples: [
            {
              completedAt: '2021-05-28T12:10:00Z',
              createdAt: '2021-05-28T11:40:00Z',
              dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
              description: 'Description for my large data',
              name: 'My large data',
              numberOfParts: 5,
              size: 10000,
              status: 'completed',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdParts: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z
            .object({
              md5: z
                .string()
                .length(32)
                .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
                .exactOptional(),
              partNumber: z
                .int()
                .min(1)
                .max(10000)
                .meta({ description: 'Part number for a large data object' })
                .exactOptional(),
              size: z.int().min(0).meta({ description: 'Part size in bytes' }).exactOptional(),
              status: z
                .enum(['pending', 'ongoing', 'completed', 'failed'])
                .meta({ description: 'State of the data part upload' })
                .exactOptional(),
            })
            .meta({
              description: 'Information about uploaded part',
              examples: [
                {
                  md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
                  partNumber: 1,
                  size: 1,
                  status: 'completed',
                },
              ],
            }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLargedataV4DataIdPartsPartNumber: t.procedure
    .input(
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
        partNumber: z
          .int()
          .min(1)
          .max(10000)
          .meta({ description: 'Part number for a large data object' }),
        md5: z
          .string()
          .length(32)
          .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
