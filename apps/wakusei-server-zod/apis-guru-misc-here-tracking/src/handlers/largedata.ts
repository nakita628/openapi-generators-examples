import { os } from '@orpc/server'
import * as z from 'zod'

export const postLargedataV4 = os
  .route({
    method: 'POST',
    path: '/largedata/v4',
    tags: ['Largedata'],
    summary: 'Creates a new data upload',
    description:
      'Creates a new multipart large data upload.  Response contains `dataId`, which is the created large data object identifier.\n',
    successDescription: 'Success\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DevicesTrackingIdMetadata = os
  .route({
    method: 'GET',
    path: '/largedata/v4/devices/{trackingId}/metadata',
    tags: ['Largedata'],
    summary: 'Gets metadata listing for all large data for a device',
    description: 'Gets metadata listing for all large data objects for a given device.\n',
    successDescription: 'Success\n',
  })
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4Health = os
  .route({
    method: 'GET',
    path: '/largedata/v4/health',
    tags: ['Largedata'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4Version = os
  .route({
    method: 'GET',
    path: '/largedata/v4/version',
    tags: ['Largedata'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLargedataV4DataId = os
  .route({
    method: 'POST',
    path: '/largedata/v4/{dataId}',
    tags: ['Largedata'],
    summary: 'Completes data upload',
    description:
      'After all parts have been uploaded, this operation completes the upload.\n\nWhen the upload has been completed, it is no longer possible to upload\nnew parts to it but the uploaded data can be downloaded.\n\nThis request has an optional `abort` query\nparameter (the default value is `false`) for aborting the upload instead\nof successfully completing it. If the upload is aborted, all of its\nparts and data are removed from HERE Tracking.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      dataId: z
        .string()
        .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Large data object identifier' }),
      abort: z
        .stringbool()
        .default(false)
        .meta({ description: 'Flag telling if the data upload should be aborted' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLargedataV4DataId = os
  .route({
    method: 'DELETE',
    path: '/largedata/v4/{dataId}',
    tags: ['Largedata'],
    summary: 'Deletes large data',
    description: 'Deletes large data object.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      dataId: z
        .string()
        .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Large data object identifier' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdData = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/data',
    tags: ['Largedata'],
    summary: 'Gets large data object',
    description:
      'Downloads a part of large data.\n\nThe data to be downloaded is identified with `dataId`. \n`offset` query paremeter specifies the first byte of the data,\nand `count` indicates how many bytes of the data is to be downloaded\nstarting from and including the `offset`. The default value for `offset`\nis zero and the for `count` it is the total size of the data.\n\nThe size of one downloaded data part must be between 1 byte and 10 MB.\n',
    successDescription: 'Success\n',
  })
  .input(
    z.object({
      dataId: z
        .string()
        .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Large data object identifier' }),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
        })
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10485760),
        )
        .meta({ description: 'Number of bytes of the data to download' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdMetadata = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/metadata',
    tags: ['Largedata'],
    summary: 'Gets metadata for a large data object',
    description: 'Gets metadata for a large data object.\n',
    successDescription: 'Success\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLargedataV4DataIdParts = os
  .route({
    method: 'GET',
    path: '/largedata/v4/{dataId}/parts',
    tags: ['Largedata'],
    summary: 'Gets parts information listing for a large data object',
    description: 'Gets information about uploaded parts for a large data object.\n',
    successDescription: 'Success\n',
  })
  .input(
    z.object({
      dataId: z
        .string()
        .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Large data object identifier' }),
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLargedataV4DataIdPartsPartNumber = os
  .route({
    method: 'PUT',
    path: '/largedata/v4/{dataId}/parts/{partNumber}',
    tags: ['Largedata'],
    summary: 'Uploads a part of a large data',
    description:
      'Uploads a part of large data. The part is identified with `dataId` and a part number.\n\nPart upload has the following limits:\n* The part numbers must start from 1, be no greater than 10000 and be consecutive.\n* The size of one uploaded data part must be between 1 byte and 1 MB.\n* Parts re-uploaded with the same `partNumber` are overridden.\n* Only `application/octet-stream` Content-Type is supported.\n\nParts can be uploaded in any order, the `partNumber` determines their\nposition in the total data.\n\nThe optional `md5` query parameter can be used to provide the MD5\ndigest for the uploaded data part. If it is specified and does not match\nto the received data, HERE Tracking returns HTTP status 400.\n\nIf the data upload is still in ***preparing*** state, HERE Tracking\nreturns HTTP status 409.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    z.object({
      dataId: z
        .string()
        .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Large data object identifier' }),
      partNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .meta({ description: 'Part number for a large data object' }),
      md5: z
        .string()
        .length(32)
        .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
