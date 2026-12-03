import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'campaignId?': CmpIdSchema }))
  .output(type(UploadSchema).array())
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
  .input(type({ upl_id: UplIdSchema }))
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
  .input(type({ upl_id: UplIdSchema }))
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
    type({
      upl_id: UplIdSchema,
      'originalFilename?': type('string').describe(
        'Original filename provided when the upload is created.',
      ),
      'requiredAddressColumnMapping?': RequiredAddressColumnMappingSchema,
      'optionalAddressColumnMapping?': OptionalAddressColumnMappingSchema,
      'metadata?': UploadsMetadataSchema,
      'mergeVariableColumnMapping?': MergeVariableColumnMappingSchema,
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
  .input(type({ upl_id: UplIdSchema }))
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
  .input(type({ upl_id: UplIdSchema, 'type?': type("'all' | 'failures' | 'successes'") }))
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
    type({
      upl_id: UplIdSchema,
      'status?': type("'Validated' | 'Failed' | 'Processing'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      data: type(
        type({
          'rowNumber?': type('number').describe(
            'The row number of the csv file containing this data.',
          ),
          'status?': type("'Validated' | 'Failed' | 'Processing'").describe(
            'The processing status of line item.',
          ),
          'errorMessage?': type('string | null').describe(
            'The error message detailing the reason why processing the line item failed.',
          ),
          'mailpieceId?': type('string | null').describe(
            'The mailpiece id created from the line item when it was validated.',
          ),
          'originalData?': type({}).describe(
            'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
          ),
        }),
      ).array(),
      'next_url?': type('string | null').describe('Url of next page of items in list.'),
      'prev_url?': type('string | null').describe('Url of previous page of items in list.'),
      count: CountSchema,
      total_count: type('number.integer').describe(
        'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
      ),
      offset: 'unknown',
    }),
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
  .input(type({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
  .output(
    type({
      id: ExIdSchema,
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A timestamp in ISO 8601 format of the date the export was created'),
      dateModified: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A timestamp in ISO 8601 format of the date the export was last modified'),
      deleted: type('boolean').describe(
        'Returns as `true` if the resource has been successfully deleted.',
      ),
      s3Url: type('string').describe('The URL for the generated export file.'),
      state: type("'in_progress' | 'failed' | 'succeeded'").describe(
        'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
      ),
      type: type("'all' | 'failures' | 'successes'").describe(
        'The export file type, which can be `all`, `failures` or `successes`.',
      ),
      uploadId: UplIdSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
