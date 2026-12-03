import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateDatasetResponseSchema,
  CsvOptionsSchema,
  DataCatalogInputDefinitionSchema,
  DatabaseInputDefinitionSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  ExcelOptionsSchema,
  FilesLimitSchema,
  FilterExpressionSchema,
  JsonOptionsSchema,
  ListDatasetsResponseSchema,
  MetadataSchema,
  PathParametersMapSchema,
  S3LocationSchema,
  TagValueSchema,
  UpdateDatasetResponseSchema,
} from '../components'

export const getDatasets = os
  .route({
    method: 'GET',
    path: '/datasets',
    description: 'Lists all of the DataBrew datasets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatasets = os
  .route({
    method: 'POST',
    path: '/datasets',
    description: 'Creates a new DataBrew dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        ),
      ),
      Format: v.optional(
        v.pipe(
          v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
          v.description(
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
          ),
        ),
      ),
      FormatOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Json: v.intersect([
                JsonOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how JSON input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
              Excel: v.intersect([
                ExcelOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how Excel input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
              Csv: v.intersect([
                CsvOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how CSV input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
          ),
        ),
      ),
      Input: v.pipe(
        v.partial(
          v.object({
            S3InputDefinition: v.intersect([
              S3LocationSchema,
              v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
            ]),
            DataCatalogInputDefinition: v.intersect([
              DataCatalogInputDefinitionSchema,
              v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
            ]),
            DatabaseInputDefinition: v.intersect([
              DatabaseInputDefinitionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Connection information for dataset input files stored in a database.',
                ),
              ),
            ]),
            Metadata: v.intersect([
              MetadataSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains additional resource information needed for specific datasets.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
      ),
      PathOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LastModifiedDateCondition: v.intersect([
                FilterExpressionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                  ),
                ),
              ]),
              FilesLimit: v.intersect([
                FilesLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If provided, this structure imposes a limit on a number of files that should be selected.',
                  ),
                ),
              ]),
              Parameters: v.intersect([
                PathParametersMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('Metadata tags to apply to this dataset.'),
        ),
      ),
    }),
  )
  .output(CreateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatasetsName = os
  .route({
    method: 'GET',
    path: '/datasets/{name}',
    description: 'Returns the definition of a specific DataBrew dataset.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DescribeDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatasetsName = os
  .route({
    method: 'PUT',
    path: '/datasets/{name}',
    description: 'Modifies the definition of an existing DataBrew dataset.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Format: v.optional(
        v.pipe(
          v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
          v.description(
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
          ),
        ),
      ),
      FormatOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Json: v.intersect([
                JsonOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how JSON input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
              Excel: v.intersect([
                ExcelOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how Excel input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
              Csv: v.intersect([
                CsvOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options that define how CSV input is to be interpreted by DataBrew.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
          ),
        ),
      ),
      Input: v.pipe(
        v.partial(
          v.object({
            S3InputDefinition: v.intersect([
              S3LocationSchema,
              v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
            ]),
            DataCatalogInputDefinition: v.intersect([
              DataCatalogInputDefinitionSchema,
              v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
            ]),
            DatabaseInputDefinition: v.intersect([
              DatabaseInputDefinitionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Connection information for dataset input files stored in a database.',
                ),
              ),
            ]),
            Metadata: v.intersect([
              MetadataSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Contains additional resource information needed for specific datasets.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        ),
      ),
      PathOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LastModifiedDateCondition: v.intersect([
                FilterExpressionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                  ),
                ),
              ]),
              FilesLimit: v.intersect([
                FilesLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If provided, this structure imposes a limit on a number of files that should be selected.',
                  ),
                ),
              ]),
              Parameters: v.intersect([
                PathParametersMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatasetsName = os
  .route({
    method: 'DELETE',
    path: '/datasets/{name}',
    description: 'Deletes a dataset from DataBrew.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DeleteDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
