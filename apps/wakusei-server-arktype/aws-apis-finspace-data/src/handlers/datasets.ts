import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      changeType: type("'REPLACE' | 'APPEND' | 'MODIFY'").describe(
        'Indicates how the given change will be applied to the dataset.',
      ),
      sourceParams: type({ '[string]': StringMapValueSchema }).describe(
        'Source Parameters of a Changeset',
      ),
      formatParams: type({ '[string]': StringMapValueSchema }).describe(
        'Format Parameters of a Changeset',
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      'autoUpdate?': type('boolean').describe('Common Boolean data type'),
      'sortColumns?': type(StringValueLength1to255Schema)
        .array()
        .describe('DataView Sort Column List'),
      'partitionColumns?': type(StringValueLength1to255Schema)
        .array()
        .describe('DataView Partition Column List'),
      'asOfTimestamp?': type('number.integer').describe('Milliseconds since UTC epoch'),
      destinationTypeParams: type({
        'destinationType?': type(DataViewDestinationTypeSchema).and(
          type('unknown').describe(
            '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
          ),
        ),
        's3DestinationExportFileFormat?': type(ExportFileFormatSchema).and(
          type('unknown').describe(
            '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
          ),
        ),
        's3DestinationExportFileFormatOptions?': type(S3DestinationFormatOptionsSchema).and(
          type('unknown').describe(
            '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
          ),
        ),
      }).describe('Structure for the Dataview destination type parameters.'),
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      changesetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID used to identify a Changeset'),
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
    type({
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
      changesetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID used to identify a Changeset'),
      'clientToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Idempotence Token for API operations'),
      sourceParams: type({ '[string]': StringMapValueSchema }).describe(
        'Source Parameters of a Changeset',
      ),
      formatParams: type({ '[string]': StringMapValueSchema }).describe(
        'Format Parameters of a Changeset',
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
    type({
      dataviewId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('DataView ID'),
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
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
    type({
      dataviewId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('DataView ID'),
      datasetId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
        .describe('ID for a given Dataset'),
    }),
  )
  .output(GetExternalDataViewAccessDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
