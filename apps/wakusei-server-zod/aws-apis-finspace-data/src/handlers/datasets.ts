import { os } from '@orpc/server'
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

export const getDatasetsDatasetIdChangesetsv2 = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetId}/changesetsv2',
    description: 'Lists the FinSpace Changesets for a Dataset.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListChangesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsDatasetIdChangesetsv2 = os
  .route({
    method: 'POST',
    path: '/datasets/{datasetId}/changesetsv2',
    description: 'Creates a new Changeset in a FinSpace Dataset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetIdDataviewsv2 = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetId}/dataviewsv2',
    description: 'Lists all available Dataviews for a Dataset.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListDataViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsDatasetIdDataviewsv2 = os
  .route({
    method: 'POST',
    path: '/datasets/{datasetId}/dataviewsv2',
    description: 'Creates a Dataview for a Dataset.',
    successDescription: 'Success',
  })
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
      asOfTimestamp: z.int().meta({ description: 'Milliseconds since UTC epoch' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetIdChangesetsv2ChangesetId = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetId}/changesetsv2/{changesetId}',
    description: 'Get information about a Changeset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasetsDatasetIdChangesetsv2ChangesetId = os
  .route({
    method: 'PUT',
    path: '/datasets/{datasetId}/changesetsv2/{changesetId}',
    description: 'Updates a FinSpace Changeset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsDatasetIdDataviewsv2DataviewId = os
  .route({
    method: 'GET',
    path: '/datasets/{datasetId}/dataviewsv2/{dataviewId}',
    description: 'Gets information about a Dataview.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
      datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
    }),
  )
  .output(GetDataViewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails = os
  .route({
    method: 'POST',
    path: '/datasets/{datasetId}/dataviewsv2/{dataviewId}/external-access-details',
    description:
      '<p>Returns the credentials to access the external Dataview from an S3 location. To call this API:</p> <ul> <li> <p>You must retrieve the programmatic credentials.</p> </li> <li> <p>You must be a member of a FinSpace user group, where the dataset that you want to access has <code>Read Dataset Data</code> permissions.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
      datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
    }),
  )
  .output(GetExternalDataViewAccessDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
