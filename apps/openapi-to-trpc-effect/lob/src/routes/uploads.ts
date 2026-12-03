import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ campaignId: Schema.optionalKey(CmpIdSchema) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UploadSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploads: t.procedure.input(Schema.toStandardSchemaV1(UploadWritableSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUploadsUplId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUploadsUplId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUploadsUplId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upl_id: UplIdSchema,
          originalFilename: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Original filename provided when the upload is created.',
            }),
          ),
          requiredAddressColumnMapping: Schema.optionalKey(RequiredAddressColumnMappingSchema),
          optionalAddressColumnMapping: Schema.optionalKey(OptionalAddressColumnMappingSchema),
          metadata: Schema.optionalKey(UploadsMetadataSchema),
          mergeVariableColumnMapping: Schema.optionalKey(MergeVariableColumnMappingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema })))
    .output(Schema.toStandardSchemaV1(UploadFileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upl_id: UplIdSchema,
          type: Schema.optionalKey(Schema.Literals(['all', 'failures', 'successes'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadCreateExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upl_id: UplIdSchema,
          status: Schema.optionalKey(Schema.Literals(['Validated', 'Failed', 'Processing'])),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            data: Schema.Array(
              Schema.Struct({
                rowNumber: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'The row number of the csv file containing this data.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['Validated', 'Failed', 'Processing']).annotate({
                    description: 'The processing status of line item.',
                  }),
                ),
                errorMessage: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The error message detailing the reason why processing the line item failed.',
                  }),
                ),
                mailpieceId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The mailpiece id created from the line item when it was validated.',
                  }),
                ),
                originalData: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                  }),
                ),
              }),
            ),
            next_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Url of next page of items in list.',
              }),
            ),
            prev_url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Url of previous page of items in list.',
              }),
            ),
            count: CountSchema,
            total_count: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['offset'].every((key) => key in input))),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdExportsExId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ upl_id: UplIdSchema, ex_id: ExIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: ExIdSchema,
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'A timestamp in ISO 8601 format of the date the export was created',
          }),
          dateModified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'A timestamp in ISO 8601 format of the date the export was last modified',
          }),
          deleted: Schema.Boolean.annotate({
            description: 'Returns as `true` if the resource has been successfully deleted.',
          }),
          s3Url: Schema.String.annotate({ description: 'The URL for the generated export file.' }),
          state: Schema.Literals(['in_progress', 'failed', 'succeeded']).annotate({
            description:
              'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
          }),
          type: Schema.Literals(['all', 'failures', 'successes']).annotate({
            description: 'The export file type, which can be `all`, `failures` or `successes`.',
          }),
          uploadId: UplIdSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
