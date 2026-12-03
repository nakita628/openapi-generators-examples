import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateChangesetResponseSchema,
  CreateDataViewResponseSchema,
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  GetChangesetResponseSchema,
  GetDataViewResponseSchema,
  GetExternalDataViewAccessDetailsResponseSchema,
  ListChangesetsResponseSchema,
  ListDataViewsResponseSchema,
  S3DestinationFormatOptionsSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
  UpdateChangesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChangesetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        changeType: z
          .enum(['REPLACE', 'APPEND', 'MODIFY'])
          .meta({ description: 'Indicates how the given change will be applied to the dataset.' }),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
      }),
    )
    .output(CreateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListDataViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        autoUpdate: z.boolean().meta({ description: 'Common Boolean data type' }).exactOptional(),
        sortColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Sort Column List' })
          .exactOptional(),
        partitionColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Partition Column List' })
          .exactOptional(),
        asOfTimestamp: z
          .int()
          .meta({ description: 'Milliseconds since UTC epoch' })
          .exactOptional(),
        destinationTypeParams: z
          .object({
            destinationType: z
              .intersection(
                DataViewDestinationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormat: z
              .intersection(
                ExportFileFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormatOptions: z
              .intersection(
                S3DestinationFormatOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Structure for the Dataview destination type parameters.' }),
      }),
    )
    .output(CreateDataViewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
      }),
    )
    .output(GetChangesetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
      }),
    )
    .output(UpdateChangesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2DataviewId: t.procedure
    .input(
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    )
    .output(GetDataViewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails: t.procedure
    .input(
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      }),
    )
    .output(GetExternalDataViewAccessDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
