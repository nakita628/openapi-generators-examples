import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploads: t.procedure
    .input(z.object({ campaignId: CmpIdSchema.exactOptional() }))
    .output(z.array(UploadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploads: t.procedure.input(UploadWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUploadsUplId: t.procedure.input(z.object({ upl_id: UplIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUploadsUplId: t.procedure.input(z.object({ upl_id: UplIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUploadsUplId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdFile: t.procedure
    .input(z.object({ upl_id: UplIdSchema }))
    .output(UploadFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdExports: t.procedure
    .input(
      z.object({
        upl_id: UplIdSchema,
        type: z.enum(['all', 'failures', 'successes']).exactOptional(),
      }),
    )
    .output(UploadCreateExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdReport: t.procedure
    .input(
      z.object({
        upl_id: UplIdSchema,
        status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdExportsExId: t.procedure
    .input(z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
    .output(
      z.object({
        id: ExIdSchema,
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in ISO 8601 format of the date the export was created',
          }),
        dateModified: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in ISO 8601 format of the date the export was last modified',
          }),
        deleted: z
          .boolean()
          .meta({
            description: 'Returns as `true` if the resource has been successfully deleted.',
          }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
