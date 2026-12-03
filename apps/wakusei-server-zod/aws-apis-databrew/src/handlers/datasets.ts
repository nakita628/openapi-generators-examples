import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      Name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
      Format: z
        .enum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])
        .meta({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        })
        .exactOptional(),
      FormatOptions: z
        .object({
          Json: z
            .intersection(
              JsonOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how JSON input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
          Excel: z
            .intersection(
              ExcelOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how Excel input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
          Csv: z
            .intersection(
              CsvOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how CSV input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        })
        .exactOptional(),
      Input: z
        .object({
          S3InputDefinition: z
            .intersection(
              S3LocationSchema,
              z.any().meta({ description: 'The Amazon S3 location where the data is stored.' }),
            )
            .exactOptional(),
          DataCatalogInputDefinition: z
            .intersection(
              DataCatalogInputDefinitionSchema,
              z.any().meta({ description: 'The Glue Data Catalog parameters for the data.' }),
            )
            .exactOptional(),
          DatabaseInputDefinition: z
            .intersection(
              DatabaseInputDefinitionSchema,
              z
                .any()
                .meta({
                  description:
                    'Connection information for dataset input files stored in a database.',
                }),
            )
            .exactOptional(),
          Metadata: z
            .intersection(
              MetadataSchema,
              z
                .any()
                .meta({
                  description:
                    'Contains additional resource information needed for specific datasets.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        }),
      PathOptions: z
        .object({
          LastModifiedDateCondition: z
            .intersection(
              FilterExpressionSchema,
              z
                .any()
                .meta({
                  description:
                    'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                }),
            )
            .exactOptional(),
          FilesLimit: z
            .intersection(
              FilesLimitSchema,
              z
                .any()
                .meta({
                  description:
                    'If provided, this structure imposes a limit on a number of files that should be selected.',
                }),
            )
            .exactOptional(),
          Parameters: z
            .intersection(
              PathParametersMapSchema,
              z
                .any()
                .meta({
                  description:
                    'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Metadata tags to apply to this dataset.' })
        .exactOptional(),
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
  .input(z.object({ name: z.string().min(1).max(255) }))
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
    z.object({
      name: z.string().min(1).max(255),
      Format: z
        .enum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])
        .meta({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        })
        .exactOptional(),
      FormatOptions: z
        .object({
          Json: z
            .intersection(
              JsonOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how JSON input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
          Excel: z
            .intersection(
              ExcelOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how Excel input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
          Csv: z
            .intersection(
              CsvOptionsSchema,
              z
                .any()
                .meta({
                  description:
                    'Options that define how CSV input is to be interpreted by DataBrew.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        })
        .exactOptional(),
      Input: z
        .object({
          S3InputDefinition: z
            .intersection(
              S3LocationSchema,
              z.any().meta({ description: 'The Amazon S3 location where the data is stored.' }),
            )
            .exactOptional(),
          DataCatalogInputDefinition: z
            .intersection(
              DataCatalogInputDefinitionSchema,
              z.any().meta({ description: 'The Glue Data Catalog parameters for the data.' }),
            )
            .exactOptional(),
          DatabaseInputDefinition: z
            .intersection(
              DatabaseInputDefinitionSchema,
              z
                .any()
                .meta({
                  description:
                    'Connection information for dataset input files stored in a database.',
                }),
            )
            .exactOptional(),
          Metadata: z
            .intersection(
              MetadataSchema,
              z
                .any()
                .meta({
                  description:
                    'Contains additional resource information needed for specific datasets.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
        }),
      PathOptions: z
        .object({
          LastModifiedDateCondition: z
            .intersection(
              FilterExpressionSchema,
              z
                .any()
                .meta({
                  description:
                    'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                }),
            )
            .exactOptional(),
          FilesLimit: z
            .intersection(
              FilesLimitSchema,
              z
                .any()
                .meta({
                  description:
                    'If provided, this structure imposes a limit on a number of files that should be selected.',
                }),
            )
            .exactOptional(),
          Parameters: z
            .intersection(
              PathParametersMapSchema,
              z
                .any()
                .meta({
                  description:
                    'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        })
        .exactOptional(),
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
  .input(z.object({ name: z.string().min(1).max(255) }))
  .output(DeleteDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
