import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      maxResults: v.optional(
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
      ),
      nextToken: v.optional(v.string()),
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
      changeType: v.pipe(
        v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
        v.description('Indicates how the given change will be applied to the dataset.'),
      ),
      sourceParams: v.pipe(
        v.record(v.string(), StringMapValueSchema),
        v.description('Source Parameters of a Changeset'),
      ),
      formatParams: v.pipe(
        v.record(v.string(), StringMapValueSchema),
        v.description('Format Parameters of a Changeset'),
      ),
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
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
      ),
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
      autoUpdate: v.optional(v.pipe(v.boolean(), v.description('Common Boolean data type'))),
      sortColumns: v.optional(
        v.pipe(v.array(StringValueLength1to255Schema), v.description('DataView Sort Column List')),
      ),
      partitionColumns: v.optional(
        v.pipe(
          v.array(StringValueLength1to255Schema),
          v.description('DataView Partition Column List'),
        ),
      ),
      asOfTimestamp: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Milliseconds since UTC epoch')),
      ),
      destinationTypeParams: v.pipe(
        v.partial(
          v.object({
            destinationType: v.intersect([
              DataViewDestinationTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                ),
              ),
            ]),
            s3DestinationExportFileFormat: v.intersect([
              ExportFileFormatSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                ),
              ),
            ]),
            s3DestinationExportFileFormatOptions: v.intersect([
              S3DestinationFormatOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Structure for the Dataview destination type parameters.'),
      ),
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      changesetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID used to identify a Changeset'),
      ),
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
    v.object({
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
      changesetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID used to identify a Changeset'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Idempotence Token for API operations'),
        ),
      ),
      sourceParams: v.pipe(
        v.record(v.string(), StringMapValueSchema),
        v.description('Source Parameters of a Changeset'),
      ),
      formatParams: v.pipe(
        v.record(v.string(), StringMapValueSchema),
        v.description('Format Parameters of a Changeset'),
      ),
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
    v.object({
      dataviewId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('DataView ID'),
      ),
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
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
    v.object({
      dataviewId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('DataView ID'),
      ),
      datasetId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
        v.description('ID for a given Dataset'),
      ),
    }),
  )
  .output(GetExternalDataViewAccessDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
