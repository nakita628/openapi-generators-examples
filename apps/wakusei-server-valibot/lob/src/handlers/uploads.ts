import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ campaignId: v.optional(CmpIdSchema) }))
  .output(v.array(UploadSchema))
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
  .input(v.object({ upl_id: UplIdSchema }))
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
  .input(v.object({ upl_id: UplIdSchema }))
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
    v.object({
      upl_id: UplIdSchema,
      originalFilename: v.optional(
        v.pipe(v.string(), v.description('Original filename provided when the upload is created.')),
      ),
      requiredAddressColumnMapping: v.optional(RequiredAddressColumnMappingSchema),
      optionalAddressColumnMapping: v.optional(OptionalAddressColumnMappingSchema),
      metadata: v.optional(UploadsMetadataSchema),
      mergeVariableColumnMapping: v.optional(MergeVariableColumnMappingSchema),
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
  .input(v.object({ upl_id: UplIdSchema }))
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
    v.object({
      upl_id: UplIdSchema,
      type: v.optional(v.picklist(['all', 'failures', 'successes'])),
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
    v.object({
      upl_id: UplIdSchema,
      status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({
        data: v.array(
          v.partial(
            v.object({
              rowNumber: v.pipe(
                v.number(),
                v.description('The row number of the csv file containing this data.'),
              ),
              status: v.pipe(
                v.picklist(['Validated', 'Failed', 'Processing']),
                v.description('The processing status of line item.'),
              ),
              errorMessage: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The error message detailing the reason why processing the line item failed.',
                ),
              ),
              mailpieceId: v.pipe(
                v.nullable(v.string()),
                v.description('The mailpiece id created from the line item when it was validated.'),
              ),
              originalData: v.pipe(
                v.object({}),
                v.description(
                  'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                ),
              ),
            }),
          ),
        ),
        next_url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Url of next page of items in list.')),
        ),
        prev_url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Url of previous page of items in list.')),
        ),
        count: CountSchema,
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
          ),
        ),
      }),
      v.check((input) => ['offset'].every((key) => key in input)),
    ),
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
  .input(v.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
  .output(
    v.object({
      id: ExIdSchema,
      dateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the export was created'),
      ),
      dateModified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the export was last modified'),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Returns as `true` if the resource has been successfully deleted.'),
      ),
      s3Url: v.pipe(v.string(), v.description('The URL for the generated export file.')),
      state: v.pipe(
        v.picklist(['in_progress', 'failed', 'succeeded']),
        v.description(
          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
        ),
      ),
      type: v.pipe(
        v.picklist(['all', 'failures', 'successes']),
        v.description('The export file type, which can be `all`, `failures` or `successes`.'),
      ),
      uploadId: UplIdSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
