import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CmpIdSchema,
  CountSchema,
  ExIdSchema,
  MergeVariableColumnMappingSchema,
  OptionalAddressColumnMappingSchema,
  RequiredAddressColumnMappingSchema,
  UplIdSchema,
  UploadCreateExportSchema,
  UploadFileSchema,
  UploadSchema,
  UploadWritableSchema,
  UploadsMetadataSchema,
} from '../components'

export const getUploads = os
  .route({
    method: 'GET',
    path: '/uploads',
    tags: ['Uploads'],
    summary: 'List',
    description: 'Returns a list of your uploads. Optionally, filter uploads by campaign.',
    successDescription:
      'An array of matching uploads. Each entry in the array is a separate upload.',
  })
  .input(z.object({ campaignId: CmpIdSchema.exactOptional() }))
  .output(z.array(UploadSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploads = os
  .route({
    method: 'POST',
    path: '/uploads',
    tags: ['Uploads'],
    summary: 'Create',
    description: 'Creates a new upload with the provided properties.',
    successStatus: 201,
    successDescription: 'Upload created successfully',
  })
  .input(UploadWritableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadsUplId = os
  .route({
    method: 'GET',
    path: '/uploads/{upl_id}',
    tags: ['Uploads'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing upload. You need only supply the unique upload identifier that was returned upon upload creation.',
    successDescription: 'Returns an upload object',
  })
  .input(z.object({ upl_id: UplIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUploadsUplId = os
  .route({
    method: 'DELETE',
    path: '/uploads/{upl_id}',
    tags: ['Uploads'],
    summary: 'Delete',
    description:
      'Delete an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(z.object({ upl_id: UplIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUploadsUplId = os
  .route({
    method: 'PATCH',
    path: '/uploads/{upl_id}',
    tags: ['Uploads'],
    summary: 'Update',
    description:
      'Update the details of an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
    successDescription: 'Returns an upload object',
  })
  .input(
    z.object({
      upl_id: UplIdSchema,
      originalFilename: z
        .string()
        .meta({ description: 'Original filename provided when the upload is created.' })
        .exactOptional(),
      requiredAddressColumnMapping: RequiredAddressColumnMappingSchema.exactOptional(),
      optionalAddressColumnMapping: OptionalAddressColumnMappingSchema.exactOptional(),
      metadata: UploadsMetadataSchema.exactOptional(),
      mergeVariableColumnMapping: MergeVariableColumnMappingSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploadsUplIdFile = os
  .route({
    method: 'POST',
    path: '/uploads/{upl_id}/file',
    tags: ['Uploads'],
    summary: 'Upload file',
    description:
      'Upload an [audience file](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide) and associate it with an upload.',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(z.object({ upl_id: UplIdSchema }))
  .output(UploadFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploadsUplIdExports = os
  .route({
    method: 'POST',
    path: '/uploads/{upl_id}/exports',
    tags: ['Uploads'],
    summary: 'Create Export',
    description:
      'Campaign Exports can help you understand exactly which records in a campaign could not be created. By initiating and retrieving an export, you will get row-by-row errors for your campaign. For a step-by-step walkthrough of creating a campaign and exporting failures, see our [Campaigns Guide](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).\n\nCreate an export file associated with an upload.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      upl_id: UplIdSchema,
      type: z.enum(['all', 'failures', 'successes']).exactOptional(),
    }),
  )
  .output(UploadCreateExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadsUplIdReport = os
  .route({
    method: 'GET',
    path: '/uploads/{upl_id}/report',
    tags: ['Uploads'],
    summary: 'Retrieve Line Item Report',
    description:
      "Retrieves the line item data for each row from the csv file associated with the upload id record. NOTE: This endpoint is currently feature flagged. Please reach out to Lob's support team if you  would like access to this API endpoint.",
    successDescription: 'Returns an report object',
  })
  .input(
    z.object({
      upl_id: UplIdSchema,
      status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({
        data: z.array(
          z.object({
            rowNumber: z
              .number()
              .meta({ description: 'The row number of the csv file containing this data.' })
              .exactOptional(),
            status: z
              .enum(['Validated', 'Failed', 'Processing'])
              .meta({ description: 'The processing status of line item.' })
              .exactOptional(),
            errorMessage: z
              .string()
              .nullable()
              .meta({
                description:
                  'The error message detailing the reason why processing the line item failed.',
              })
              .exactOptional(),
            mailpieceId: z
              .string()
              .nullable()
              .meta({
                description: 'The mailpiece id created from the line item when it was validated.',
              })
              .exactOptional(),
            originalData: z
              .object({})
              .meta({
                description:
                  'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
              })
              .exactOptional(),
          }),
        ),
        next_url: z
          .string()
          .nullable()
          .meta({ description: 'Url of next page of items in list.' })
          .exactOptional(),
        prev_url: z
          .string()
          .nullable()
          .meta({ description: 'Url of previous page of items in list.' })
          .exactOptional(),
        count: CountSchema,
        total_count: z
          .int()
          .meta({
            description:
              'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
          }),
      })
      .refine((val) => ['offset'].every((key) => key in val)),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadsUplIdExportsExId = os
  .route({
    method: 'GET',
    path: '/uploads/{upl_id}/exports/{ex_id}',
    tags: ['Uploads'],
    summary: 'Retrieve Export',
    description:
      "Retrieves the details of an existing export. You need only supply the unique export identifier that was returned upon export creation. If you try retrieving an export immediately after creating one (i.e., before we're done processing the export), you will get back an export object with `state = in_progress`.",
    successDescription: 'Returns an export object',
  })
  .input(z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
  .output(
    z.object({
      id: ExIdSchema,
      dateCreated: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp in ISO 8601 format of the date the export was created' }),
      dateModified: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'A timestamp in ISO 8601 format of the date the export was last modified',
        }),
      deleted: z
        .boolean()
        .meta({ description: 'Returns as `true` if the resource has been successfully deleted.' }),
      s3Url: z.string().meta({ description: 'The URL for the generated export file.' }),
      state: z
        .enum(['in_progress', 'failed', 'succeeded'])
        .meta({
          description:
            'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
        }),
      type: z
        .enum(['all', 'failures', 'successes'])
        .meta({
          description: 'The export file type, which can be `all`, `failures` or `successes`.',
        }),
      uploadId: UplIdSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
