import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploads: t.procedure
    .input(v.partial(v.object({ campaignId: CmpIdSchema })))
    .output(v.array(UploadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploads: t.procedure.input(UploadWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUploadsUplId: t.procedure.input(v.object({ upl_id: UplIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUploadsUplId: t.procedure.input(v.object({ upl_id: UplIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUploadsUplId: t.procedure
    .input(
      v.object({
        upl_id: UplIdSchema,
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description('Original filename provided when the upload is created.'),
          ),
        ),
        requiredAddressColumnMapping: v.optional(RequiredAddressColumnMappingSchema),
        optionalAddressColumnMapping: v.optional(OptionalAddressColumnMappingSchema),
        metadata: v.optional(UploadsMetadataSchema),
        mergeVariableColumnMapping: v.optional(MergeVariableColumnMappingSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdFile: t.procedure
    .input(v.object({ upl_id: UplIdSchema }))
    .output(UploadFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdExports: t.procedure
    .input(
      v.object({
        upl_id: UplIdSchema,
        type: v.optional(v.picklist(['all', 'failures', 'successes'])),
      }),
    )
    .output(UploadCreateExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdReport: t.procedure
    .input(
      v.object({
        upl_id: UplIdSchema,
        status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.metadata({ examples: [10] }),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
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
                  v.description(
                    'The mailpiece id created from the line item when it was validated.',
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdExportsExId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
